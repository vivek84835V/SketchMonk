const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");

// if (process.env.NODE_ENV === "development") {
router.post("/create", async (req, res) => {
  const owner = await ownerModel.find();
  if (owner.length > 20) {
    return res
      .status(500)
      .send(
        "You not have Permission to create a owner that have already one owner.",
      );
  }

  let { fullname, email, password } = req.body;

  const ownerCreated = await ownerModel.create({
    fullname,
    email,
    password,
  });

  res.status(200).send(ownerCreated);
});
// }

router.get("/admin", async (req, res) => {
  let success = req.flash("success");
  const owner = await ownerModel.find();
  res.send(owner);
  // res.render("CreateProduct", { success });
});

module.exports = router;
