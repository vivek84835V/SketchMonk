const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  fullname: String,
  email: String,
  password: String,
  isadmin: Boolean,
  contact: Number,
  Profilepic: String,
  Products: {
    type: Array,
    default: [],
  },
});

module.exports = mongoose.model("user", userSchema);
