const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");
const cors = require("cors");
require("dotenv").config();

const usermodel = require("./models/users-model");
const productmodel = require("./models/products-model");
const usersRoutes = require("./routes/usersRoutes");
const productRoutes = require("./routes/productRoutes");
const ownerRoutes = require("./routes/ownerRoutes");
const indexRoutes = require("./routes/index");
const flash = require("connect-flash");
const session = require("express-session");

const mongodb = require("./config/mongoose-connection");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  session({
    secret: process.env.SS_KEY,
    resave: false,
    saveUninitialized: true,
  }),
);

app.use(flash());

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "Public")));

app.use("/", indexRoutes);
app.use("/users", usersRoutes);
app.use("/products", productRoutes);
app.use("/owner", ownerRoutes);

app.listen(3000, (err) => {
  console.log("Server is Running Bro");
});
