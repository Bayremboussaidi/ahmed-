const express = require("express");
const connection = require("../connection");
const router = express.Router();

const fs = require("fs");
const path = require("path");
const multer = require("multer");
//add_fiche_contrat

const storagefileContrat = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule } = req.query;
    const fileName = `${Matricule}-Contrat.pdf`;
    cb(null, fileName);
  },
});
const uploadfichecontrat = multer({ storage: storagefileContrat });
//********************************************* */
//add_fiche_contrat1

const storagefileContrat1 = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule } = req.query;
    const fileName = `${Matricule}-Contrat1.pdf`;
    cb(null, fileName);
  },
});
const uploadfichecontrat1 = multer({ storage: storagefileContrat1 });
//********************************************* */
//add_fiche_contrat2

const storagefileContrat2 = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule } = req.query;
    const fileName = `${Matricule}-Contrat2.pdf`;
    cb(null, fileName);
  },
});
const uploadfichecontrat2 = multer({ storage: storagefileContrat2 });
//********************************************* */
//add_fiche_poste

const storagefilePoste = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule } = req.query;
    const fileName = `${Matricule}-Poste.pdf`;
    cb(null, fileName);
  },
});
const uploadficheposte = multer({ storage: storagefilePoste });
//********************************************* */

//add_fiche_contrat_comp

const storagefileuploadficheComp = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule } = req.query;
    const fileName = `${Matricule}-Contrat-Comp.pdf`;
    cb(null, fileName);
  },
});
const uploadfichecomp = multer({ storage: storagefileuploadficheComp });
//********************************************* */

//add_fiche_contrat_comp1

const storagefileuploadficheComp1 = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule } = req.query;
    const fileName = `${Matricule}-Contrat1-Comp1.pdf`;
    cb(null, fileName);
  },
});
const uploadfichecomp1 = multer({ storage: storagefileuploadficheComp1 });
//********************************************* */

//add_fiche_contrat_comp2

const storagefileuploadficheComp2 = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule } = req.query;
    const fileName = `${Matricule}-Contrat2-Comp2.pdf`;
    cb(null, fileName);
  },
});
const uploadfichecomp2 = multer({ storage: storagefileuploadficheComp2 });
//********************************************* */

var auth = require("../services/authentication");
var checkRoleRH = require("../services/checkRole");
const PDFDocument = require("pdfkit");




//get All Contrat
router.get(
  "/getAllContrat",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    var query =
      "SELECT co.Matricule, e.FullName, co.TypeContrat, co.Salaire, DATE_FORMAT(co.DateDeb, '%Y-%m-%d') AS DateDeb, DATE_FORMAT(co.DateFin, '%Y-%m-%d') AS DateFin, co.StatusContrat, co.TypeContrat1, co.Salaire1, DATE_FORMAT(co.DateDeb1, '%Y-%m-%d') AS DateDeb1, DATE_FORMAT(co.DateFin1, '%Y-%m-%d') AS DateFin1, co.StatusContrat1, co.TypeContrat2, co.Salaire2, DATE_FORMAT(co.DateDeb2, '%Y-%m-%d') AS DateDeb2, DATE_FORMAT(co.DateFin2, '%Y-%m-%d') AS DateFin2, co.StatusContrat2 FROM contrat co LEFT JOIN employee e ON co.Matricule = e.Matricule ";

    connection.query(query, (err, results) => {
      if (!err) {
        return res.status(200).json(results);
      } else {
        return res.status(500).json(err);
      }
    });
  }
);
//get All Contrat By Matricule
router.get(
  "/getInfoContratByMatricule",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    const coMatriculeQuery = req.query;
    var query =
      "SELECT co.Matricule, e.FullName, co.TypeContrat, co.Salaire, DATE_FORMAT(co.DateDeb, '%Y-%m-%d') AS DateDeb, DATE_FORMAT(co.DateFin, '%Y-%m-%d') AS DateFin, co.StatusContrat, co.TypeContrat1, co.Salaire1, DATE_FORMAT(co.DateDeb1, '%Y-%m-%d') AS DateDeb1, DATE_FORMAT(co.DateFin1, '%Y-%m-%d') AS DateFin1, co.StatusContrat1, co.TypeContrat2, co.Salaire2, DATE_FORMAT(co.DateDeb2, '%Y-%m-%d') AS DateDeb2, DATE_FORMAT(co.DateFin2, '%Y-%m-%d') AS DateFin2, co.StatusContrat2 FROM contrat co LEFT JOIN employee e ON co.Matricule = e.Matricule WHERE co.Matricule=? ";

    connection.query(query, [coMatriculeQuery.Matricule], (err, results) => {
      if (!err) {
        return res.status(200).json(results);
      } else {
        return res.status(500).json(err);
      }
    });
  }
);

// Get_Contrat_By_TypeContrat
router.get(
  "/getContratByTypeContrat",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
   
    var query = "SELECT Matricule, FullName, TypeContrat FROM Contrat ";

    connection.query(query,  (err, results) => {
      if (!err) {
        return res.status(200).json(results);
      } else {
        return res.status(500).json(err);
      }
    });
  }
);

// Get_Contrat_By_StatusContrat
router.get(
  "/getContratByStatusContrat",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
   
    var query = "SELECT Matricule, FullName, StatusContrat FROM Contrat ";

    connection.query(query,  (err, results) => {
      if (!err) {
        return res.status(200).json(results);
      } else {
        return res.status(500).json(err);
      }
    });
  }
);


router.patch("/", (req, res, next) => {
  const coMatriculeQuery = req.query;
  const coMatriculeBody = req.body;

  var selectQuery = "SELECT * FROM contrat WHERE Matricule = ?";
  connection.query(selectQuery, [coMatriculeQuery.Matricule], (err, rows) => {
    if (err) {
      return res.status(500).json(err);
    }

    if (rows.length === 0) {
      return res.status(404).json({ message: "Contrat not found" });
    }

    const currentData = rows[0];
    const updatedData = {
      TypeContrat: coMatriculeBody.TypeContrat || currentData.TypeContrat,
      Salaire: coMatriculeBody.Salaire || currentData.Salaire,
      DateDeb: coMatriculeBody.DateDeb || currentData.DateDeb,
      DateFin: coMatriculeBody.DateFin || currentData.DateFin,
      TypeContrat1: coMatriculeBody.TypeContrat1 || currentData.TypeContrat1,
      Salaire1: coMatriculeBody.Salaire1 || currentData.Salaire1,
      DateDeb1: coMatriculeBody.DateDeb1 || currentData.DateDeb1,
      DateFin1: coMatriculeBody.DateFin1 || currentData.DateFin1,
      TypeContrat2: coMatriculeBody.TypeContrat2 || currentData.TypeContrat2,
      Salaire2: coMatriculeBody.Salaire2 || currentData.Salaire2,
      DateDeb2: coMatriculeBody.DateDeb2 || currentData.DateDeb2,
      DateFin2: coMatriculeBody.DateFin2 || currentData.DateFin2,
    };

    var updateQuery = `
      UPDATE contrat
      SET 
        TypeContrat = ?, Salaire = ?, DateDeb = ?, DateFin = ?,
        TypeContrat1 = ?, Salaire1 = ?, DateDeb1 = ?, DateFin1 = ?,
        TypeContrat2 = ?, Salaire2 = ?, DateDeb2 = ?, DateFin2 = ?
      WHERE Matricule = ?`;

    connection.query(
      updateQuery,
      [
        updatedData.TypeContrat,
        updatedData.Salaire,
        updatedData.DateDeb,
        updatedData.DateFin,
        updatedData.TypeContrat1,
        updatedData.Salaire1,
        updatedData.DateDeb1,
        updatedData.DateFin1,
        updatedData.TypeContrat2,
        updatedData.Salaire2,
        updatedData.DateDeb2,
        updatedData.DateFin2,
        coMatriculeQuery.Matricule,
      ],
      (err, results) => {
        if (!err) {
          if (results.affectedRows == 0) {
            return res.status(404).json({ message: "Contrat not found" });
          }
          return res
            .status(200)
            .json({ message: "Contrat updated successfully" });
        } else {
          return res.status(500).json(err);
        }
      }
    );
  });
});


// Delete Contrat By Matricule
router.delete(
  "/",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    const coMatriculeQuery = req.query;
    var query = "DELETE FROM contrat WHERE Matricule=?";

    connection.query(query, [coMatriculeQuery.Matricule], (err, results) => {
      if (!err) {
        if (results.affectedRows > 0) {
          return res
            .status(200)
            .json({ message: "Contrat deleted successfully" });
        } else {
          return res.status(404).json({ message: "Contrat not found" });
        }
      } else {
        return res.status(500).json(err);
      }
    });
  }
);

//download_fiche_contrat
router.get("/downloadPDF", (req, res) => {
  const { Matricule } = req.query;
  const fileName = `${Matricule}-Contrat.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);
  try {
    if (fs.existsSync(filePath)) {
      res.download(filePath, fileName, (err) => {
        if (err) {
          console.error("Error downloading PDF:", err);
          res.status(500).send("Internal Server Error");
        }
      });
    } else {
      res.status(404).send("File Not Found");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});

//download_fiche1_contrat1
router.get("/download1PDF", (req, res) => {
  const { Matricule } = req.query;
  const fileName = `${Matricule}-Contrat1.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);
  try {
    if (fs.existsSync(filePath)) {
      res.download(filePath, fileName, (err) => {
        if (err) {
          console.error("Error downloading PDF:", err);
          res.status(500).send("Internal Server Error");
        }
      });
    } else {
      res.status(404).send("File Not Found");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});

//download_fiche2_contrat2
router.get("/download2PDF", (req, res) => {
  const { Matricule } = req.query;
  const fileName = `${Matricule}-Contrat2.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);
  try {
    if (fs.existsSync(filePath)) {
      res.download(filePath, fileName, (err) => {
        if (err) {
          console.error("Error downloading PDF:", err);
          res.status(500).send("Internal Server Error");
        }
      });
    } else {
      res.status(404).send("File Not Found");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});

router.get("/downloadFichePostePDF", (req, res) => {
  const { Matricule } = req.query;
  const fileName = `${Matricule}-Poste.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);

  try {
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Disposition", "inline; filename=" + fileName);
      res.setHeader("Content-Type", "application/pdf");

      const fileStream = fs.createReadStream(filePath);
      fileStream.pipe(res);
    } else {
      res.status(404).send("File Not Found");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});

//download_fiche_contrat_comp
router.get("/downloadCompPDF", (req, res) => {
  const { Matricule } = req.query;
  const fileName = `${Matricule}-Contrat-Comp.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);
  try {
    if (fs.existsSync(filePath)) {
      res.download(filePath, fileName, (err) => {
        if (err) {
          console.error("Error downloading PDF:", err);
          res.status(500).send("Internal Server Error");
        }
      });
    } else {
      res.status(404).send("File Not Found");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});

//download_fiche_contrat_comp1
router.get("/downloadComp1PDF", (req, res) => {
  const { Matricule } = req.query;
  const fileName = `${Matricule}-Contrat1-Comp1.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);
  try {
    if (fs.existsSync(filePath)) {
      res.download(filePath, fileName, (err) => {
        if (err) {
          console.error("Error downloading PDF:", err);
          res.status(500).send("Internal Server Error");
        }
      });
    } else {
      res.status(404).send("File Not Found");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});

//download_fiche_contrat_comp2
router.get("/downloadComp2PDF", (req, res) => {
  const { Matricule } = req.query;
  const fileName = `${Matricule}-Contrat2-Comp2.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);
  try {
    if (fs.existsSync(filePath)) {
      res.download(filePath, fileName, (err) => {
        if (err) {
          console.error("Error downloading PDF:", err);
          res.status(500).send("Internal Server Error");
        }
      });
    } else {
      res.status(404).send("File Not Found");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});

//upload_fiche
//contrat_fiche_upload
router.post(
  "/uploadFicheContratPDF",
  uploadfichecontrat.single("file"),
  (req, res) => {
    res.status(200).send("File Contrat uploaded successfully");
  }
);
//contrat1_fiche_upload
router.post(
  "/uploadFicheContrat1PDF",
  uploadfichecontrat1.single("file"),
  (req, res) => {
    res.status(200).send("File Contrat 1 uploaded successfully");
  }
);
//contrat2_fiche_upload
router.post(
  "/uploadFicheContrat2PDF",
  uploadfichecontrat2.single("file"),
  (req, res) => {
    res.status(200).send("File Contrat 2 uploaded successfully");
  }
);
//poste_fiche_upload
router.post(
  "/uploadFichePostePDF",
  uploadficheposte.single("file"),
  (req, res) => {
    res.status(200).send("File Contrat uploaded successfully");
  }
);

//contrat_fiche_upload_Comp
router.post(
  "/uploadFicheContratCompPDF",
  uploadfichecomp.single("file"),
  (req, res) => {
    res.status(200).send("File Contrat Comp uploaded successfully");
  }
);

//contrat_fiche_upload_Comp1
router.post(
  "/uploadFicheContratComp1PDF",
  uploadfichecomp1.single("file"),
  (req, res) => {
    res.status(200).send("File Contrat Comp uploaded successfully");
  }
);

//contrat_fiche_upload_Comp2
router.post(
  "/uploadFicheContratComp2PDF",
  uploadfichecomp2.single("file"),
  (req, res) => {
    res.status(200).send("File Contrat Comp uploaded successfully");
  }
);

module.exports = router;
