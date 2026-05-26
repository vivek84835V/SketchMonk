const express = require("express");
const router = express.Router();
const islogedin = require("../middleware/ProtectedRoutes");
const productsModel = require("../models/products-model");

router.get("/", (req, res) => {
  let error = req.flash("error");
  // res.render("index", { error });
  res.send(error);
});

module.exports = router;
