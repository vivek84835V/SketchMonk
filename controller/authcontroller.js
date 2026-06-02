const express = require("express");
const usermodel = require("../models/users-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const generateToken = require("../utils/generateToken");
const flash = require("connect-flash");
const ownerModel = require("../models/owner-model");
const tokenBlacklistModel = require("../models/blackListToken-model");

const register = async function (req, res) {
  let { fullname, email, password } = req.body;
  try {
    bcrypt.genSalt(10, (err, salt) => {
      bcrypt.hash(password, salt, async (err, hash) => {
        if (err) {
          res.send(err.message);
        } else {
          const usercreated = await usermodel.create({
            fullname,
            email,
            password: hash,
          });

          generateToken(usercreated, res);
          // res.redirect("/");
          res.status(201).json({
            message: "Registration Successfull",
            user: usercreated,
          });
        }
      });
    });
  } catch (err) {
    res.send(err.message);
  }
};

const login = async function (req, res) {
  try {
    let { email, password } = req.body;
    const user = await usermodel.findOne({ email });

    if (!user) {
      req.flash("error", "Invalid Account Details");
      // return res.redirect("/");
      return res.send("Invalid Account Details");
    }
    bcrypt.compare(password, user.password, (err, result) => {
      if (result) {
        // res.redirect("/home");
        const token = generateToken(user, res);
        res.status(200).json({
          message: "Login Successfull",
          user: {
            token,
            id: user._id,
            fullname: user.fullname,
            email: user.email,
            cart: user.cart,
            orders: user.orders,
          },
        });
      } else {
        req.flash("error", "Email or Password incorrect");
        // return res.redirect("/");
        return res.send("Email or Password incorrect");
      }
    });
  } catch (err) {
    res.send(err.message);
  }
};

const logout = async function (req, res) {
  try {
    const token = req.cookies.Token;

    if (!token) {
      return res.status(401).json({
        message: "Invalid User",
      });
    }

    await tokenBlacklistModel.create({
      token,
    });

    res.clearCookie("Token");
    return res.status(200).json({
      message: "Logged out successfully",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

const getUser = async function (req, res) {
  try {
    const getuser = req.user;
    if (!getuser) {
      return res.status(401).json({
        message: "User Not Found",
      });
    }

    return res.status(200).json({
      message: "Get User Succesfully",
      user: getuser,
    });
  } catch (err) {
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

const ownerRegister = async function (req, res) {
  const owner = await ownerModel.find();
  if (owner.length > 20) {
    return res
      .status(500)
      .send(
        "You not have Permission to create a owner that have already one owner.",
      );
  }
  try {
    let {
      fullname,
      email,
      password,
      contact,
      Profilepic,
      companyname,
      city,
      businessbio,
    } = req.body;

    const owner = await ownerModel.findOne({ email });
    if (owner) {
      return res.status(400).send("Owner with this email already exists");
    }

    bcrypt.genSalt(10, (err, salt) => {
      bcrypt.hash(password, salt, async (err, hash) => {
        if (err) {
          res.status(500).send(err.message);
        } else {
          const ownerCreated = await ownerModel.create({
            fullname,
            email,
            password: hash,
            contact,
            Profilepic: req.file ? req.file.originalname : undefined,
            companyname,
            city,
            businessbio,
          });
          generateToken(ownerCreated, res);
          res.status(200).json({
            message: "Owner Register Succesfull",
            owner: ownerCreated,
          });
        }
      });
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

const ownerLogin = async function (req, res) {
  try {
    let { fullname, email, password } = req.body;
    const owner = await ownerModel.findOne({ email });

    if (!owner) {
      return res.status(404).send("Owner not found");
    }

    bcrypt.compare(password, owner.password, (err, result) => {
      if (result) {
        const token = generateToken(owner, res);
        res.status(200).json({
          message: "owner login succesfull",
          owner: {
            token,
            owner,
          },
        });
      } else {
        res.status(403).send("Invalid Credentials");
      }
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

const getowners = async function (req, res) {
  let success = req.flash("success");
  const owner = await ownerModel.find();
  res.status(200).json({ owners: owner });
};

const ownerlogout = async function (req, res) {
  try {
    const token = req.cookies.Token;

    if (!token) {
      return res.status(401).json({
        message: "Invalid Owner",
      });
    }

    await tokenBlacklistModel.create({
      token,
    });

    res.clearCookie("Token");
    return res.status(200).json({
      message: "Logged out successfully",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  register,
  login,
  logout,
  ownerRegister,
  ownerLogin,
  getowners,
  ownerlogout,
  getUser,
};
