const express = require("express");
const router = express.Router();
const upload = require("../config/multer-config");
const productmodel = require("../models/products-model");

router.post("/create", upload.single("image"), async (req, res) => {
  try {
    let { name, price, discount, bgcolor, panelcolor, textcolor, image } =
      req.body;

    const products = await productmodel.create({
      name,
      price,
      discount,
      bgcolor,
      panelcolor,
      textcolor,
      image: req.file.buffer,
    });

    req.flash("success", "Product Successfully Created");
    res.redirect("/owner/admin");
  } catch (err) {
    res.send(err.message);
  }
});

module.exports = router;
