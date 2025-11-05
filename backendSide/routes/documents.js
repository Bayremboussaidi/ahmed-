const express = require("express");
const connection = require("../connection");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const multer = require("multer");
var auth = require("../services/authentication");
var checkRoleRH = require("../services/checkRole");



//********************************************* */
//Add_File_Cin
const storagefileCin = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule } = req.query;
    const fileName = `${Matricule}-CIN.pdf`;
    cb(null, fileName);
  },
});
const uploadfilecin = multer({ storage: storagefileCin });
//********************************************* */
//********************************************* */
//Add_File_Diplome
const storagefileDiplome = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule } = req.query;
    const fileName = `${Matricule}-Diplome.pdf`;
    cb(null, fileName);
  },
});
const uploadfilediplome = multer({ storage: storagefileDiplome });
//********************************************* */
//********************************************* */
//Add_File_Extrait_Naissance
const storagefileExNai = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule } = req.query;
    const fileName = `${Matricule}-ExtraitNaissance.pdf`;
    cb(null, fileName);
  },
});
const uploadfileexnai = multer({ storage: storagefileExNai });
//********************************************* */
//********************************************* */
//Add_File_Rib
const storagefileRib = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule } = req.query;
    const fileName = `${Matricule}-RIB.pdf`;
    cb(null, fileName);
  },
});
const uploadfilerib = multer({ storage: storagefileRib });
//********************************************* */
//Add_File_Paie
const storagefilePaie = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule } = req.query;
    const fileName = `${Matricule}-PAIE.pdf`;
    cb(null, fileName);
  },
});
const uploadfilepaie = multer({ storage: storagefilePaie });
/************************************************************/
//Add_File_Attestaion_De_Travail
const storagefileAttDeTra = multer.diskStorage({
  destination: (req, file, cb) => {
    const { Matricule } = req.query;
    const uploadPath = path.join(__dirname, "upload", Matricule);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const { Matricule } = req.query;
    const fileName = `${Matricule}-AttDeTra.pdf`;
    cb(null, fileName);
  },
});
const uploadfileattdetra = multer({ storage: storagefileAttDeTra });

//Download_file
//download_file_Cin
router.get("/downloadFileCinPDF", (req, res) => {
  const { Matricule } = req.query;
  const fileName = `${Matricule}-CIN.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);

  try {
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Disposition", "inline; filename=" + fileName);
      res.setHeader("Content-Type", "application/pdf");

      const fileStream = fs.createReadStream(filePath);
      fileStream.pipe(res);
    } else {
      res.status(404).send("File non trouvé");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});
//download_file_Diplome
router.get("/downloadFileDiplomePDF", (req, res) => {
  const { Matricule } = req.query;
  const fileName = `${Matricule}-Diplome.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);

  try {
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Disposition", "inline; filename=" + fileName);
      res.setHeader("Content-Type", "application/pdf");

      const fileStream = fs.createReadStream(filePath);
      fileStream.pipe(res);
    } else {
      res.status(404).send("File non trouvé");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});
//download_file_ExNai
router.get("/downloadFileExNaiPDF", (req, res) => {
  const { Matricule } = req.query;
  const fileName = `${Matricule}-ExtraitNaissance.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);

  try {
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Disposition", "inline; filename=" + fileName);
      res.setHeader("Content-Type", "application/pdf");

      const fileStream = fs.createReadStream(filePath);
      fileStream.pipe(res);
    } else {
      res.status(404).send("File non trouvé");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});
//download_file_Rib
router.get("/downloadFileRibPDF", (req, res) => {
  const { Matricule } = req.query;
  const fileName = `${Matricule}-RIB.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);

  try {
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Disposition", "inline; filename=" + fileName);
      res.setHeader("Content-Type", "application/pdf");

      const fileStream = fs.createReadStream(filePath);
      fileStream.pipe(res);
    } else {
      res.status(404).send("File non trouvé");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});
//download_file_Paie
router.get("/downloadFilePaiePDF", (req, res) => {
  const { Matricule } = req.query;
  const fileName = `${Matricule}-PAIE.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);

  try {
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Disposition", "inline; filename=" + fileName);
      res.setHeader("Content-Type", "application/pdf");

      const fileStream = fs.createReadStream(filePath);
      fileStream.pipe(res);
    } else {
      res.status(404).send("File non trouvé");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});
//download_file_Attestaion_De_Travail
router.get("/downloadFileAttDeTraPDF", (req, res) => {
  const { Matricule } = req.query;
  const fileName = `${Matricule}-AttDeTra.pdf`;
  const filePath = path.join(__dirname, "upload", Matricule, fileName);

  try {
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Disposition", "inline; filename=" + fileName);
      res.setHeader("Content-Type", "application/pdf");

      const fileStream = fs.createReadStream(filePath);
      fileStream.pipe(res);
    } else {
      res.status(404).send("File non trouvé");
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Internal Server Error");
  }
});

//upload_file
//Cin_file_upload
router.post(
  "/uploadFileCinPDF",
  uploadfilecin.single("file"),
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    res.status(200).send("Fichier CIN téléchargé avec succès");
  }
);
//Diplome_file_upload
router.post(
  "/uploadFileDiplomePDF",
  uploadfilediplome.single("file"),
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    res.status(200).send("Fichier Diplôme téléchargé avec succès");
  }
);
//ExNai_file_upload
router.post(
  "/uploadFileExNaiPDF",
  uploadfileexnai.single("file"),
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    res.status(200).send("Fichier Extrait de naissance téléchargé avec succès");
  }
);
//Rib_file_upload
router.post(
  "/uploadFileRibPDF",
  uploadfilerib.single("file"),
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    res.status(200).send("Fichier RIB téléchargé avec succès");
  }
);
//Paie_file_upload
router.post(
  "/uploadFilePaiePDF",
  uploadfilepaie.single("file"),
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    res.status(200).send("Fichier Paie téléchargé avec succès");
  }
);
//Attestation_De_Travail_file_upload
router.post(
  "/uploadFileAttDeTraPDF",
  uploadfileattdetra.single("file"),
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    res.status(200).send("Fichier Attestation de travail téléchargé avec succès");
  }
);

module.exports = router;
