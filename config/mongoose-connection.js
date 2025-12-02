const mongoose = require("mongoose");

mongoose
  .connect("mongodb://localhost/SketchMonk")
  .then(() => {
    console.log("Connected");
  })
  .catch((err) => {
    console.log(err);
  });
