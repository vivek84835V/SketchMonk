const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const usermodel = require("./models/users-model");
const productmodel = require("./models/products-model");
const usersRoutes = require("./routes/usersRoutes");
const productRoutes = require("./routes/productRoutes");
const ownerRoutes = require("./routes/ownerRoutes");

const mongodb = require("./config/mongoose-connection");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "Public")));

app.use("/users", usersRoutes);
app.use("/products", productRoutes);
app.use("/owner", ownerRoutes);

app.listen(3000, (err) => {
  console.log("Server is Running Bro");
});
