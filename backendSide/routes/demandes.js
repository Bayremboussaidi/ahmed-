const express = require("express");
const connection = require("../connection");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const auth = require("../services/authentication");
const checkRoleRH = require("../services/checkRole");
const multer = require("multer");
const { query, body, validationResult } = require("express-validator");
require("dotenv").config();

// Function to ensure the directory exists
function ensureDirectoryExistence(filePath) {
  const dirname = path.dirname(filePath);
  if (fs.existsSync(dirname)) {
    return true;
  }
  ensureDirectoryExistence(dirname);
  fs.mkdirSync(dirname);
}

// Add_File_Justif
const storagefileJustif = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    ensureDirectoryExistence(uploadPath);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule, DateJourEtat } = req.query;
    const fileName = `${Matricule}${DateJourEtat}-Justif.pdf`;
    cb(null, fileName);
  },
});
const uploadfilejustif = multer({ storage: storagefileJustif });

//get_all_Demandes
router.get(
  "/getAllDemandes",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    var query =
      "select de.idDemande, de.Matricule, e.FullName, de.TypeDemande, DATE_FORMAT(de.DateDebConge, '%Y-%m-%d') AS DateDebConge, de.NbrJourConge, DATE_FORMAT(de.DateFinConge, '%Y-%m-%d') AS DateFinConge, de.MoisPaie, de.CommentDemande, de.StatusDemande, DATE_FORMAT(de.LogDemande, '%Y-%m-%d %H:%i:%s') AS LogDemande from demandes de LEFT JOIN employee e ON e.Matricule = de.Matricule ORDER BY de.idDemande DESC";

    connection.query(query, (err, results) => {
      if (!err) {
        const filteredResults = results.map((row) => {
          return Object.fromEntries(
            Object.entries(row).filter(([key, value]) => value !== null)
          );
        });
        return res.status(200).json(filteredResults);
      } else {
        return res.status(500).json(err);
      }
    });
  }
);
//get_Demandes_by_idDemande
router.get(
  "/getDemandesById",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    const demandeQuery = req.query;
    var query =
      "select de.idDemande, de.Matricule, e.FullName, de.TypeDemande, DATE_FORMAT(de.DateDebConge, '%Y-%m-%d') AS DateDebConge, de.NbrJourConge, DATE_FORMAT(de.DateFinConge, '%Y-%m-%d') AS DateFinConge, de.MoisPaie, de.CommentDemande, de.StatusDemande, DATE_FORMAT(de.LogDemande, '%Y-%m-%d %H:%i:%s') AS LogDemande from demandes de LEFT JOIN employee e ON e.Matricule = de.Matricule WHERE de.idDemande=? ";

    connection.query(query, [demandeQuery.idDemande], (err, results) => {
      if (!err) {
        const filteredResults = results.map((row) => {
          return Object.fromEntries(
            Object.entries(row).filter(([key, value]) => value !== null)
          );
        });
        return res.status(200).json(filteredResults);
      } else {
        return res.status(500).json(err);
      }
    });
  }
);
//get_Demandes_by_Matricule
router.get(
  "/getDemandesByMatricule",
  // auth.authenticateToken,
  // checkRoleRH.checkRoleRH,
  (req, res) => {
    const demandeQuery = req.query;
    var query =
      "select de.idDemande, de.Matricule, e.FullName, de.TypeDemande, DATE_FORMAT(de.DateDebConge, '%Y-%m-%d') AS DateDebConge, de.NbrJourConge, DATE_FORMAT(de.DateFinConge, '%Y-%m-%d') AS DateFinConge, de.MoisPaie, de.CommentDemande, de.StatusDemande, DATE_FORMAT(de.LogDemande, '%Y-%m-%d %H:%i:%s') AS LogDemande from demandes de LEFT JOIN employee e ON e.Matricule = de.Matricule WHERE de.Matricule=? ";

    connection.query(query, [demandeQuery.Matricule], (err, results) => {
      if (!err) {
        const filteredResults = results.map((row) => {
          return Object.fromEntries(
            Object.entries(row).filter(([key, value]) => value !== null)
          );
        });
        return res.status(200).json(filteredResults);
      } else {
        return res.status(500).json(err);
      }
    });
  }
);
router.delete(
  "/deleteDemande",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  [query("idDemande").isInt().withMessage("idDemande Doit être un entier")],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { idDemande } = req.query;

    const query = `
        DELETE FROM demandes WHERE idDemande = ?`;

    connection.query(query, [idDemande], (err, results) => {
      if (err) {
        return res.status(500).json(err);
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ message: "Demande non trouvé" });
      }
      return res.status(200).json({ message: "Demande Supprimé avec succès" });
    });
  }
);
////////////////////////////////////////////////////////////////
//Create_Demande
router.post(
  "/addDemande",
  // auth.authenticateToken,
  // checkRoleRH.checkRoleRH,
  [
    body("Matricule").isString().notEmpty(),
    body("TypeDemande").isIn(["Attestation", "FicheDePaie", "Conge", "CertificatDeTravail"]),
    body("DateDebConge").optional().isDate({ format: "YYYY-MM-DD" }),
    body("NbrJourConge").optional().isInt().toInt(),
    body("DateFinConge").optional().isDate({ format: "YYYY-MM-DD" }),
    body("MoisPaie")
      .optional()
      .isIn([
        "Janvier",
        "Février",
        "Mars",
        "Avril",
        "Mai",
        "Juin",
        "Juillet",
        "Août",
        "Septembre",
        "Octobre",
        "Novembre",
        "Décembre",
      ]),
    body("CommentDemande").optional().isString(),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const {
        Matricule,
        TypeDemande,
        DateDebConge,
        NbrJourConge,
        DateFinConge,
        MoisPaie,
        CommentDemande,
      } = req.body;

      if (TypeDemande === "Conge") {
        const soldeCongeQuery = `
            SELECT e.SoldeConge
            FROM employee e
            WHERE e.Matricule = ?`;

        const [employeeData] = await connection
          .promise()
          .query(soldeCongeQuery, [Matricule]);

        if (employeeData.length === 0) {
          return res.status(404).json({ message: "Employé non trouvé" });
        }

        const { SoldeConge } = employeeData[0];

        if (SoldeConge <= NbrJourConge) {
          return res
            .status(400)
            .json({ message: "Solde de congé insuffisant pour cet employé" });
        }
      }

      if (DateDebConge) {
        const currentDate = new Date();
        const debCongeDate = new Date(DateDebConge);
        const diffInDays = (debCongeDate - currentDate) / (1000 * 3600 * 24);

        if (diffInDays <= 4) {
          return res.status(400).json({
            message:
              "La DateDebConge doit être au moins 5 jours après la date actuelle",
          });
        }
      }

      const insertQuery = `
          INSERT INTO demandes (Matricule, TypeDemande, DateDebConge, NbrJourConge, DateFinConge, MoisPaie, CommentDemande)
          VALUES (?, ?, ?, ?, ?, ?, ?)`;

      const values = [
        Matricule,
        TypeDemande,
        DateDebConge,
        NbrJourConge,
        DateFinConge,
        MoisPaie,
        CommentDemande,
      ];

      const [result] = await connection.promise().query(insertQuery, values);

      return res.status(201).json({
        message: "Demande ajoutée avec succès",
        idDemande: result.insertId,
      });
    } catch (error) {
      console.error("Erreur lors de ajout de la demande:", error);
      return res.status(500).json({
        message: "Erreur lors de ajout de la demande",
        error: error.message,
      });
    }
  }
);

//Update_StatusDemande&& ecrase SoldeCongee
router.put(
  "/updateDemandeStatus",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  [body("StatusDemande").isIn(["EnCours", "Confirmer", "Annuler"])],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { idDemande } = req.query;
      const { StatusDemande } = req.body;

      const demandeQuery = `
          SELECT *
          FROM demandes
          WHERE idDemande = ?`;

      const [demandeData] = await connection
        .promise()
        .query(demandeQuery, [idDemande]);

      if (demandeData.length === 0) {
        return res.status(404).json({ message: "Demande non trouvé" });
      }

      const updateQuery = `
          UPDATE demandes
          SET StatusDemande = ?
          WHERE idDemande = ?`;

      await connection.promise().query(updateQuery, [StatusDemande, idDemande]);

      if (
        StatusDemande === "Confirmer" &&
        demandeData[0].TypeDemande === "Conge"
      ) {
        const { Matricule, NbrJourConge } = demandeData[0];

        const updateSoldeQuery = `
            UPDATE employee
            SET SoldeConge = SoldeConge - ?
            WHERE Matricule = ?`;

        await connection
          .promise()
          .query(updateSoldeQuery, [NbrJourConge, Matricule]);
      }

      return res
        .status(200)
        .json({ message: "StatusDemande Mis à jour avec succès" });
    } catch (error) {
      console.error("Erreur lors de la mise à jour StatusDemande:", error);
      return res.status(500).json({
        message: "Erreur lors de la mise à jour StatusDemande",
        error: error.message,
      });
    }
  }
);

//download_file_Justif
router.get("/downloadFileJustifPDF", (req, res) => {
  const { Matricule, DateJourEtat } = req.query;
  const fileName = `${Matricule}${DateJourEtat}-Justif.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);

  try {
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Disposition", "inline; filename=" + fileName);
      res.setHeader("Content-Type", "application/pdf");

      const fileStream = fs.createReadStream(filePath);
      fileStream.pipe(res);
    } else {
      res.status(404).send("File not found");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});

// Justif_file_upload
router.post(
  "/uploadFileJustifPDF",
  uploadfilejustif.single("file"),
  // auth.authenticateToken,
  // checkRoleRH.checkRoleRH,
  (req, res) => {
    res.status(200).send("File Justif uploaded successfully");
  }
);

router.get("/checkToken", auth.authenticateToken, (req, res) => {
  return res.status(200).json({ message: "true" });
});

module.exports = router;

// fiche paie
// attestaion
// certif