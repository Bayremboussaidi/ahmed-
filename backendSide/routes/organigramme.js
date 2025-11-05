const express = require("express");
const connection = require("../connection");
const router = express.Router();
const auth = require("../services/authentication");
const checkRoleRH = require("../services/checkRole");

require("dotenv").config();


module.exports = router;