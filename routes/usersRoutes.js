const express = require("express");
const router = express.Router();
const usermodel = require("../models/users-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const generateToken = require("../utils/generateToken");
const flash = require("connect-flash");
const {
  register,
  login,
  logout,
  getUser,
  getAllUser,
} = require("../controller/authcontroller");
const { getData, islogedin } = require("../middleware/ProtectedRoutes");

router.post("/register", register);
router.post("/login", login);
router.get("/logout", logout);
router.get("/getuser", getData, islogedin, getUser);
module.exports = router;
