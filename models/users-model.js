const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  fullname: String,
  email: String,
  password: String,
  isadmin: Boolean,
  contact: Number,
  Profilepic: String,
  cart: {
    type: String,
    default: [],
  },
  order: {
    type: String,
    default: [],
  },
});

module.exports = mongoose.model("user", userSchema);
