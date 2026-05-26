const express = require("express");
const usermodel = require("../models/users-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const generateToken = require("../utils/generateToken");
const flash = require("connect-flash");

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
          res.send("Registration Successfull", usercreated);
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
      return res.redirect("/");
    }
    bcrypt.compare(password, user.password, (err, result) => {
      if (result) {
        generateToken(user, res);
        // res.redirect("/home");
        res.send("Login Successfull", user);
      } else {
        req.flash("error", "Email or Password incorrect");
        return res.redirect("/");
      }
    });
  } catch (err) {
    res.send(err.message);
  }
};

const logout = async function (req, res) {
  res.cookie("Token", "");
  // res.redirect("/");
  res.send("Logout Successfull");
};

module.exports = { register, login, logout };
