const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Owner Here");
});

module.exports = router;
