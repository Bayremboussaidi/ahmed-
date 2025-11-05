const express = require("express");
const connection = require("../connection");
const multer = require("multer");
const path = require("path");
const csv = require("fast-csv");
const fs = require("fs");
const router = express.Router();

var auth = require("../services/authentication");
var checkRoleRH = require("../services/checkRole");


//import_file_to_table_mysql
//********************************************************* */
let storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, "./uploads/");
  },
  filename: (req, file, callback) => {
    callback(
      null,
      file.fieldname + "-" + Date.now() + path.extname(file.originalname)
    );
  },
});
let upload = multer({
  storage: storage,
});
router.post("/importEtatPresanceCSV", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).send("No file uploaded.");
  }
  const filePath = path.join(__dirname, "../uploads/", req.file.filename);
  console.log("File path:", filePath);
  uploadEtatPresanceCSV(filePath, res);
});
function uploadEtatPresanceCSV(filePath, res) {
  connection.query("SET NAMES 'utf8mb4';", (err) => {
    if (err) {
      console.error("Error setting character set:", err);
      return res.status(500).send("Error setting character set.");
    }

    let stream = fs.createReadStream(filePath);
    let csvDataColl = [];
    let fileStream = csv
      .parse({ headers: true, encoding: "utf8" })
      .on("data", function (data) {
        csvDataColl.push([
          data.Matricule,
          data.DateJourEtat,
          data.EtatDePresance,
        ]);
      })
      .on("end", function () {
        console.log("CSV Data Collection:", csvDataColl);

        let query =
          "INSERT INTO etatdepresance (Matricule, DateJourEtat, EtatDePresance) VALUES ?";
        connection.query(query, [csvDataColl], (error, results) => {
          if (error) {
            console.error("Database error:", error);
            return res.status(500).send("Database query error.");
          }
          console.log("Insertion results:", results);

          connection.query("SHOW WARNINGS", (warnErr, warnings) => {
            if (warnErr) {
              console.error("Error fetching warnings:", warnErr);
              return res.status(500).send("Error fetching warnings.");
            }
            console.log("Warnings:", warnings);
            res.send("Records imported successfully.");

            fs.unlinkSync(filePath);
          });
        });
      })
      .on("error", function (error) {
        console.error("CSV parsing error:", error);
        res.status(500).send("Error while processing CSV file.");
      });

    stream.pipe(fileStream);
  });
}
//get_all_EtatDePresance
router.get(
  "/getAllEtatDePresance",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,

  (req, res) => {
    var query =
      "select edp.idEDP, edp.Matricule, e.FullName, DATE_FORMAT(edp.DateJourEtat, '%Y-%m-%d') AS DateJourEtat, edp.EtatDePresance, edp.Justif from etatdepresance edp LEFT JOIN employee e ON e.Matricule = edp.Matricule ORDER BY edp.idEDP DESC";
    connection.query(query, (err, results) => {
      if (!err) {
        return res.status(200).json(results);
      } else {
        return res.status(500).json(err);
      }
    });
  }
);
//get_EtatDePresanceByMatricule
router.get(
  "/getEtatDePresanceByMatricule",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,

  (req, res) => {
    const edpQuery = req.query;
    var query =
      "SELECT edp.idEDP, edp.Matricule, e.FullName, DATE_FORMAT(edp.DateJourEtat, '%Y-%m-%d') AS DateJourEtat, edp.EtatDePresance from etatdepresance edp LEFT JOIN employee e ON e.Matricule = edp.Matricule WHERE edp.Matricule=? ";
    connection.query(query, [edpQuery.Matricule], (err, results) => {
      if (!err) {
        return res.status(200).json(results);
      } else {
        return res.status(500).json(err);
      }
    });
  }
);

//get_EtatDePresanceById
router.get(
  "/getEtatDePresanceById",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,

  (req, res) => {
    const edpQuery = req.query;
    var query =
      "SELECT edp.idEDP, edp.Matricule, e.FullName, DATE_FORMAT(edp.DateJourEtat, '%Y-%m-%d') AS DateJourEtat, edp.EtatDePresance from etatdepresance edp LEFT JOIN employee e ON e.Matricule = edp.Matricule WHERE edp.idEDP=? ";
    connection.query(query, [edpQuery.idEDP], (err, results) => {
      if (!err) {
        return res.status(200).json(results);
      } else {
        return res.status(500).json(err);
      }
    });
  }
);
// Filtre get: get etat de presence between two date
router.get(
  "/getEtatDePresanceByFilterDate",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({ message: "Please provide both startDate and endDate." });
    }

    var query =
      "select edp.idEDP, edp.Matricule, e.FullName, DATE_FORMAT(edp.DateJourEtat, '%Y-%m-%d') AS DateJourEtat, edp.EtatDePresance, edp.Justif " +
      "from etatdepresance edp LEFT JOIN employee e ON e.Matricule = edp.Matricule " +
      "WHERE edp.DateJourEtat BETWEEN ? AND ? " +
      "ORDER BY edp.idEDP DESC";

    connection.query(query, [startDate, endDate], (err, results) => {
      if (!err) {
        return res.status(200).json(results);
      } else {
        return res.status(500).json(err);
      }
    });
  }
);


//Delete_EtatDePresance_with_idEDP
router.delete(
  "/DeleteEtatDePresance",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res, next) => {
    const { idEDP } = req.query;

    if (!idEDP) {
      return res.status(400).json({
        message: "idEDP est requis.",
      });
    }

    const query = "DELETE FROM etatdepresance WHERE idEDP=?";
    connection.query(query, [idEDP], (err, results) => {
      if (!err) {
        if (results.affectedRows === 0) {
          return res.status(404).json({ message: "EDP non trouvé" });
        }
        return res
          .status(200)
          .json({ message: "EtatDePresance supprimé avec succès" });
      } else {
        return res.status(500).json(err);
      }
    });
  }
);
//Add_New_row_in_EtatDePresance
router.post(
  "/addEtatDePresance",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    const { Matricule, DateJourEtat, EtatDePresance } = req.body;

    if (!Matricule || !DateJourEtat || !EtatDePresance) {
      return res.status(400).json({
        message: "Matricule, DateJourEtat, and EtatDePresance sont requis.",
      });
    }

    const query =
      "INSERT INTO etatdepresance (Matricule, DateJourEtat, EtatDePresance) VALUES (?, ?, ?)";
    connection.query(
      query,
      [Matricule, DateJourEtat, EtatDePresance],
      (err, results) => {
        if (!err) {
          return res.status(201).json({
            message: "EtatDePresance ajouté avec succès",
            idEDP: results.insertId,
          });
        } else {
          return res.status(500).json(err);
        }
      }
    );
  }
);
//Update_EtatDePresance_Justif
router.patch(
  "/UpdateEtatDePresance",
   auth.authenticateToken,
   checkRoleRH.checkRoleRH,
  upload.single("Justif"),
  (req, res, next) => {
    const { idEDP } = req.query;
    const { EtatDePresance, DateJourEtat } = req.body; 
    const file = req.file;

    if (!idEDP) {
      return res.status(400).json({
        message: "idEDP is required.",
      });
    }

    let query = "UPDATE etatdepresance SET ";
    let params = [];

    if (EtatDePresance) {
      query += "EtatDePresance = ?";
      params.push(EtatDePresance);
    }

    if (DateJourEtat) {
      if (params.length > 0) query += ", ";
      query += "DateJourEtat = ?";
      params.push(DateJourEtat);
    }

    if (file) {
      if (params.length > 0) query += ", ";
      query += "Justif = ?";

      fs.readFile(file.path, (err, data) => {
        if (err) {
          return res
            .status(500)
            .json({ message: "Error reading file", error: err });
        }

        params.push(data);

        if (params.length === 0) {
          return res.status(400).json({
            message:
              "Au moins un des champs EtatDePresance, DateJourEtat ou Justif doit être fourni.",
          });
        }

        query += " WHERE idEDP = ?";
        params.push(idEDP);

        connection.query(query, params, (err, results) => {
          if (!err) {
            if (results.affectedRows === 0) {
              return res.status(404).json({ message: "EDP non trouvé" });
            }
            return res
              .status(200)
              .json({ message: "État de présence mis à jour avec succès" });
          } else {
            return res.status(500).json(err);
          }
        });
      });
    } else {
      if (params.length === 0) {
        return res.status(400).json({
          message:
            "Au moins un des champs EtatDePresance, DateJourEtat ou Justif doit être fourni.",
        });
      }

      query += " WHERE idEDP = ?";
      params.push(idEDP);

      connection.query(query, params, (err, results) => {
        if (!err) {
          if (results.affectedRows === 0) {
            return res.status(404).json({ message: "EDP non trouvé" });
          }
          return res
            .status(200)
            .json({ message: "État de présence mis à jour avec succès" });
        } else {
          return res.status(500).json(err);
        }
      });
    }
  }
);


module.exports = router;
