const jwt = require("jsonwebtoken");
const usersModel = require("../models/users-model");
const flash = require("connect-flash");
const expresssession = require("express-session");

async function islogedin(req, res, next) {
  try {
    const token = req.cookies.Token;

    if (!token) {
      req.flash("error", "unauthorize Route");
      return res.redirect("/");
    }

    const data = jwt.verify(token, process.env.JWT_KEY);

    const user = await usersModel
      .findOne({ email: data.email })
      .select("-password");

    if (!user) {
      req.flash("error", "User Not Found");
      return res.redirect("/");
    }

    req.user = user;
    return next();
  } catch (err) {
    req.flash("error", "Something Went Wrong");
    res.redirect("/");
  }
}

module.exports = islogedin;
