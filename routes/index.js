const express = require("express");
const router = express.Router();
const islogedin = require("../middleware/ProtectedRoutes");

router.get("/", (req, res) => {
  let error = req.flash("error");
  res.render("index", { error });
});

router.get("/home", islogedin, (req, res) => {
  res.render("Home");
});

module.exports = router;
