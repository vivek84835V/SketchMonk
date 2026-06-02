const express = require("express");
const router = express.Router();
const upload = require("../config/multer-config");
const productmodel = require("../models/products-model");
const islogedin = require("../middleware/ProtectedRoutes");
const ownerModel = require("../models/owner-model");

const CreateProduct = async function (req, res) {
  try {
    let { name, price, discount, bgcolor, panelcolor, textcolor, image } =req.body;

    const products = await productmodel.create({
      name,
      price,
      discount,
      bgcolor,
      panelcolor,
      textcolor,
      image: req.file.buffer,
    });

    const owner = await ownerModel.findById(req.owner._id);

    owner.Products.push(products._id);

    await owner.save();

    req.flash("success", "Product Successfully Created");
    return res.status(200).json({
      message: "Successfull Created Product",
      owner,
      products,
    });
    // res.redirect("/owner/admin");
  } catch (err) {
    res.send(err.message);
  }
};

module.exports = { CreateProduct };
