const express = require("express");
const router = express.Router();
const usermodel = require("../models/users-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const generateToken = require("../utils/generateToken");
const flash = require("connect-flash");
const { register, login, logout } = require("../controller/authcontroller");

router.post("/register", register);
router.post("/login", login);
router.get("/logout", logout);

module.exports = router;
