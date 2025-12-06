const jwt = require("jsonwebtoken");

function generateToken(user, res) {
  const token = jwt.sign(
    { email: user.email, id: user._id },
    process.env.JWT_KEY
  );
  res.cookie("Token", token);
  return token;
}

module.exports = generateToken;
