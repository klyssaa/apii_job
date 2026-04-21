const { createUser, findUserByEmail, findUserById } = require("../models/User");
const {
  hashPassword,
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/helpers");
const pool = require("../config/database");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password || !name) {
    return res.status(400).json({
      status: "failed",
      message: "Email, password, and name are required",
    });
  }
  try {
    const existing = await findUserByEmail(email);
    if (existing)
      return res
        .status(400)
        .json({ status: "failed", message: "Email already exists" });
    const hashed = hashPassword(password);
    const user = await createUser(email, hashed, name);
    res.status(201).json({
      status: "success",
      message: "User created",
      data: {
        id: String(user.id),
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error", message: "Internal server error" });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res
      .status(400)
      .json({ status: "failed", message: "Email and password required" });
  }
  try {
    const user = await findUserByEmail(email);
    if (!user || !comparePassword(password, user.password)) {
      return res
        .status(401)
        .json({ status: "failed", message: "Invalid credentials" });
    }
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    await pool.query(
      `INSERT INTO refresh_tokens (token, user_id, expires_at) VALUES ($1, $2, NOW() + INTERVAL '7 days')`,
      [refreshToken, user.id],
    );
    res.status(200).json({ accessToken, refreshToken });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error", message: "Internal server error" });
  }
};

const refreshToken = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken)
    return res
      .status(400)
      .json({ status: "failed", message: "Refresh token required" });
  try {
    const tokenRecord = await pool.query(
      "SELECT * FROM refresh_tokens WHERE token = $1",
      [refreshToken],
    );
    if (tokenRecord.rows.length === 0)
      return res
        .status(403)
        .json({ status: "failed", message: "Invalid refresh token" });
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_KEY);
    const user = await findUserById(decoded.id);
    if (!user)
      return res
        .status(403)
        .json({ status: "failed", message: "User not found" });
    const newAccessToken = generateAccessToken(user);
    res.status(200).json({ accessToken: newAccessToken });
  } catch (err) {
    res
      .status(403)
      .json({ status: "failed", message: "Invalid or expired refresh token" });
  }
};

const logout = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken)
    return res
      .status(400)
      .json({ status: "failed", message: "Refresh token required" });
  try {
    await pool.query("DELETE FROM refresh_tokens WHERE token = $1", [
      refreshToken,
    ]);
    res
      .status(200)
      .json({ status: "success", message: "Logged out successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error", message: "Internal server error" });
  }
};

const getUserProfile = async (req, res) => {
  const { id } = req.params;
  if (!id || isNaN(id)) {
    return res
      .status(404)
      .json({ status: "failed", message: "User not found" });
  }
  try {
    const userId = parseInt(id, 10);
    const user = await findUserById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ status: "failed", message: "User not found" });
    }
    return res.status(200).json({
      status: "success",
      data: {
        id: String(user.id),
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Error in getUserProfile:", error);
    return res
      .status(500)
      .json({ status: "error", message: "Internal server error" });
  }
};

module.exports = { register, login, refreshToken, logout, getUserProfile };
