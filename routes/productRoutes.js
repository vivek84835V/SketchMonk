const express = require("express");
const router = express.Router();
const upload = require("../config/multer-config");
const productmodel = require("../models/products-model");
const {
  islogedin,
  isownerlogedin,
  getData,
} = require("../middleware/ProtectedRoutes");
const ownerModel = require("../models/owner-model");
const { CreateProduct } = require("../controller/ProductController");



router.post(
  "/create",
  getData,
  isownerlogedin,
  upload.single("image"),
  CreateProduct,
);

router.get("/", getData, islogedin, async (req, res) => {
  const product = await productmodel.find();
  if (!product) {
    return res.status(401).json({ message: "there is not Product Found" });
  } else {
    res.status(200).json({ product });
  }
});

module.exports = router;
