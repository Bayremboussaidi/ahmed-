const express = require("express");
const connection = require("../connection");
const router = express.Router();
const { query, body, validationResult } = require('express-validator');
const auth = require("../services/authentication");
var checkRoleRH = require("../services/checkRole");
const multer = require('multer');
const cron = require('node-cron');


require("dotenv").config();

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });


//get_all_Blogs
router.get(
  "/getAllBlogs",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,

  (req, res) => {
    var query =
      "select bl.idBlog, e.Departement, e.FullName, bl.TitleBlog, bl.VotreBlog, bl.PhotoBlog, bl.CountBlog, DATE_FORMAT(bl.LogBlog, '%Y-%m-%d %H:%i:%s') AS LogBlog from blogs bl LEFT JOIN employee e ON e.Matricule = bl.Matricule ORDER BY bl.idBlog DESC";
      connection.query(query, (err, results) => {
        if (!err) {
          const filteredResults = results.map(row => {
            return Object.fromEntries(Object.entries(row).filter(([key, value]) => value !== null));
          });
          return res.status(200).json(filteredResults);
        } else {
          return res.status(500).json(err);
        }
      });
  }
);
//get_all_Blogs
router.get(
  "/getBlogById",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,

  (req, res) => {
    const blogQuery = req.query;
    var query =
      "select bl.idBlog, e.Departement, e.FullName, bl.TitleBlog, bl.VotreBlog, bl.PhotoBlog, bl.CountBlog, DATE_FORMAT(bl.LogBlog, '%Y-%m-%d %H:%i:%s') AS LogBlog from blogs bl LEFT JOIN employee e ON e.Matricule = bl.Matricule WHERE bl.idBlog=? ";
      connection.query(query,[blogQuery.idBlog], (err, results) => {
        if (!err) {
          const filteredResults = results.map(row => {
            return Object.fromEntries(Object.entries(row).filter(([key, value]) => value !== null));
          });
          return res.status(200).json(filteredResults);
        } else {
          return res.status(500).json(err);
        }
      });
  }
);
//Delete_Blog
router.delete(
  "/deleteBlog",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  [
    query('idBlog').isInt().withMessage('idBlog doit être un entier')
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { idBlog } = req.query;

    const query = `
      DELETE FROM blogs WHERE idBlog = ?`;

    connection.query(query, [idBlog], (err, results) => {
      if (err) {
        return res.status(500).json(err);
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ message: 'Blog non trouvé' });
      }
      return res.status(200).json({ message: 'Blog supprimé avec succès' });
    });
  }
);
//Create_Blog
router.post(
  "/addBlog",
  auth.authenticateToken,
  checkRoleRH.checkRoleRH,
  upload.single('PhotoBlog'),
  [
    body('Matricule').isString().notEmpty().withMessage('Matricule est requis et doit être une chaîne de caractères'),
    body('TitleBlog').isString().notEmpty().withMessage('TitleBlog est requis et doit être une chaîne de caractères'),
    body('VotreBlog').isString().notEmpty().withMessage('VotreBlog est requis et doit être une chaîne de caractères'),
  ],
  async (req, res) => {
    try {
      console.log("Request body:", req.body);

      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { Matricule, TitleBlog, VotreBlog } = req.body;
      const PhotoBlog = req.file ? req.file.buffer : null;

      const insertQuery = `
        INSERT INTO blogs (Matricule, TitleBlog, VotreBlog, PhotoBlog)
        VALUES (?, ?, ?, ?)`;

      const values = [Matricule, TitleBlog, VotreBlog, PhotoBlog];

      const [result] = await connection.promise().query(insertQuery, values);

      return res.status(201).json({ message: 'Blog ajouté avec succès', idBlog: result.insertId });
    } catch (error) {
      console.error('Error adding blog:', error);
      return res.status(500).json({ message: 'Error adding blog', error: error.message });
    }
  }
);

/////auto
cron.schedule('0 9 * * *', async () => {
  console.log('Cron job running at midnight...');
  try {
    const today = new Date();
    const month = today.getMonth() + 1;
    const day = today.getDate();

    const birthdateEmployees = await getEmployeesWithBirthday(month, day);

    if (birthdateEmployees.length > 0) {
      for (const employee of birthdateEmployees) {
        await createBirthdayBlog(employee);
      }
      console.log('Automatic birthday blogs added successfully.');
    } else {
      console.log('No employees found with birthday today.');
    }
  } catch (error) {
    console.error('Error in birthday blog scheduler:', error);
  }
});
async function getEmployeesWithBirthday(month, day) {
  const query = `
    SELECT Matricule, FullName, ImageProfil
    FROM employee
    WHERE MONTH(DateNaissance) = ? AND DAY(DateNaissance) = ?`;
  
  const [rows] = await connection.promise().query(query, [month, day]);
  return rows;
}
async function createBirthdayBlog(employee) {
  const { Matricule, FullName, ImageProfil } = employee;
  const TitleBlog = 'Anniversaire'; 
  const VotreBlog = `Joyeux anniversaire à ${FullName}!`;

  const insertQuery = `
    INSERT INTO blogs (Matricule, TitleBlog, VotreBlog, PhotoBlog, CountBlog)
    VALUES (?, ?, ?, ?, 0)`;

  const values = [Matricule, TitleBlog, VotreBlog, ImageProfil];

  const [result] = await connection.promise().query(insertQuery, values);
  console.log(`Birthday blog added for ${FullName}. ID: ${result.insertId}`);
}

router.get("/checkToken", auth.authenticateToken, (req, res) => {
    return res.status(200).json({ message: "true" });
  });
  
  module.exports = router;