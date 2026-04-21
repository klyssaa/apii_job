const pool = require("../config/database");

const createUser = async (email, password, name, role = "candidate") => {
  const result = await pool.query(
    "INSERT INTO users (email, password, name, role) VALUES ($1, $2, $3, $4) RETURNING id, email, name, role",
    [email, password, name, role],
  );
  return result.rows[0];
};

const findUserByEmail = async (email) => {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
};

const findUserById = async (id) => {
  const result = await pool.query(
    "SELECT id, email, name, role FROM users WHERE id = $1",
    [id],
  );
  return result.rows[0];
};

module.exports = { createUser, findUserByEmail, findUserById };
