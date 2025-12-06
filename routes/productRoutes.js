const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Here product Routes");
});

module.exports = router;
