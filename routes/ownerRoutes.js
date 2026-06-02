const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");
const {
  ownerRegister,
  ownerLogin,
  getowners,
  ownerlogout,
} = require("../controller/authcontroller");
const upload = require("../config/multer-config");

// if (process.env.NODE_ENV === "development") { } //this function outside of /create

router.post("/create", upload.single("Profilepic"), ownerRegister);
router.post("/login", ownerLogin);
router.get("/admin", getowners);
router.get("/ownerlogout", ownerlogout);

module.exports = router;
