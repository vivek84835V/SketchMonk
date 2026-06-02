const jwt = require("jsonwebtoken");
const usersModel = require("../models/users-model");
const flash = require("connect-flash");
const expresssession = require("express-session");
const ownerModel = require("../models/owner-model");
const tokenBlacklistModel = require("../models/blackListToken-model");

async function islogedin(req, res, next) {
  try {
    const token = req.cookies.Token;

    if (!token) {
      req.flash("error", "unauthorize Route");
      return res.status(401).json({
        message: "Please login to see Products",
      });
    }

    const isTokenBlackListed = await tokenBlacklistModel.findOne({
      token,
    });

    if (isTokenBlackListed) {
      return res.status(401).json({
        message: "Token is Invalid",
      });
    }

    const data = jwt.verify(token, process.env.JWT_KEY);

    const user = await usersModel
      .findById(req.currentuser.id)
      .select("-password");

    if (!user) {
      req.flash("error", "User Not Found");
      return res.status(401).json({
        message: "User Not Found",
      });
    }

    req.user = user;
    return next();
  } catch (err) {
    req.flash("error", "Something Went Wrong");
    res.status(301).json({
      message: "Somethign went wrong",
    });
  }
}

async function isownerlogedin(req, res, next) {
  try {
    const token = req.cookies.Token;

    if (!token) {
      return res.status(201).json({
        message: "something went wrong Try Owner Login",
      });
    }

    const isTokenBlackListed = await tokenBlacklistModel.findOne({
      token,
    });

    if (isTokenBlackListed) {
      return res.status(401).json({
        message: "Token is Invalid",
      });
    }

    const data = jwt.verify(token, process.env.JWT_KEY);

    const owner = await ownerModel
      .findById(req.currentuser.id)
      .select("-password")
      .populate("Products");

    if (!owner) {
      return res.status(401).json("Owner not Found");
    }
    req.owner = owner;
    return next();
  } catch (err) {
    res.send(err);
  }
}

async function getData(req, res, next) {
  const token = req.cookies.Token;

  if (!token) {
    return res.status(401).json({
      message: "something went wrong",
    });
  }

  const isTokenBlackListed = await tokenBlacklistModel.findOne({
    token,
  });

  if (isTokenBlackListed) {
    return res.status(401).json({
      message: "Token is Invalid",
    });
  }

  try {
    const data = jwt.verify(token, process.env.JWT_KEY);

    req.currentuser = data;

    next();
  } catch (err) {
    res.send(err);
  }
}

module.exports = { islogedin, isownerlogedin, getData };
