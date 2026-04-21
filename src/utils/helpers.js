const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const hashPassword = (password) => bcrypt.hashSync(password, 10);
const comparePassword = (password, hash) => bcrypt.compareSync(password, hash);

const generateAccessToken = (user) => {
  const secret = process.env.ACCESS_TOKEN_KEY || "rahasiaakses123";
  return jwt.sign({ id: user.id, email: user.email, role: user.role }, secret, {
    expiresIn: "3h",
  });
};

const generateRefreshToken = (user) => {
  const secret = process.env.REFRESH_TOKEN_KEY || "rahasiarefresh456";
  return jwt.sign({ id: user.id }, secret, { expiresIn: "7d" });
};

module.exports = {
  hashPassword,
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
};
