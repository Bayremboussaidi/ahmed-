const express = require("express");
const connection = require("../connection");
const router = express.Router();
const auth = require("../services/authentication");
var checkRoleRH = require("../services/checkRole");

require("dotenv").config();

//get_all_Reclamations
router.get(
  "/getAllReclammations",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,

  (req, res) => {
    var query =
      "select re.idReclamation, re.Matricule, e.FullName, re.TypeReclamation, re.Reclamation, DATE_FORMAT(re.LogReclamation, '%Y-%m-%d %H:%i:%s') AS LogReclamation from reclamations re LEFT JOIN employee e ON e.Matricule = re.Matricule ORDER BY re.idReclamation DESC";
    connection.query(query, (err, results) => {
      if (!err) {
        return res.status(200).json(results);
      } else {
        return res.status(500).json(err);
      }
    });
  }
);

//get_Reclamations_By_Matricule
router.get(
  "/getReclammationsByMatricule",
  // auth.authenticateToken,
  // checkRoleRH.checkRoleRH,

  (req, res) => {
    const reclamationQuery = req.query;

    var query =
      "select re.Matricule, e.FullName, re.TypeReclamation, re.Reclamation, DATE_FORMAT(re.LogReclamation, '%Y-%m-%d %H:%i:%s') AS LogReclamation from reclamations re LEFT JOIN employee e ON e.Matricule = re.Matricule WHERE re.Matricule=?";
    connection.query(query, [reclamationQuery.Matricule], (err, results) => {
      if (!err) {
        return res.status(200).json(results);
      } else {
        return res.status(500).json(err);
      }
    });
  }
);

router.post(
  "/addReclamation",
  // auth.authenticateToken,
  // checkRoleRH.checkRoleRH,
  (req, res) => {
    const { Matricule, TypeReclamation, Reclamation } = req.body;
    if (!Matricule || !TypeReclamation || !Reclamation) {
      return res.status(400).json({
        error:
          "Tous les champs (Matricule, Type de Réclamation, Réclamation) sont requis",
      });
    }

    const query =
      "INSERT INTO reclamations (Matricule, TypeReclamation, Reclamation) VALUES (?, ?, ?)";

    connection.query(
      query,
      [Matricule, TypeReclamation, Reclamation],
      (err, results) => {
        if (!err) {
          return res
            .status(201)
            .json({ message: "Réclamation ajoutée avec succès" });
        } else {
          return res.status(500).json(err);
        }
      }
    );
  }
);

router.delete(
  "/deleteReclamation",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  (req, res) => {
    const { idReclamation } = req.query;

    if (!idReclamation) {
      return res.status(400).json({ error: "idReclamation est requis" });
    }

    const query = "DELETE FROM reclamations WHERE idReclamation = ?";
    const params = [idReclamation];

    connection.query(query, params, (err, results) => {
      if (!err) {
        if (results.affectedRows === 0) {
          return res.status(404).json({
            message: "Aucune réclamation trouvée avec l'idRéclamation fourni",
          });
        }
        return res
          .status(200)
          .json({ message: "Réclamation supprimée avec succès" });
      } else {
        return res.status(500).json(err);
      }
    });
  }
);

router.get("/checkToken", auth.authenticateToken, (req, res) => {
  return res.status(200).json({ message: "true" });
});

// add ENUM [Repas - Planning - Personnelle]
// check delete api
module.exports = router;
