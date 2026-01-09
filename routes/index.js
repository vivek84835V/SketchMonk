const express = require("express");
const router = express.Router();
const islogedin = require("../middleware/ProtectedRoutes");
const productsModel = require("../models/products-model");

router.get("/", (req, res) => {
  let error = req.flash("error");
  res.render("index", { error });
});

router.get("/home", islogedin, async (req, res) => {
  const products = await productsModel.find();
  res.render("Home", { products });
});

module.exports = router;
