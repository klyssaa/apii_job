const pool = require("../config/database");

const createCompany = async (name, description, location, userId) => {
  const result = await pool.query(
    `INSERT INTO companies (name, description, location, user_id) 
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [name, description, location, userId],
  );
  return result.rows[0];
};

const getAllCompanies = async () => {
  const result = await pool.query("SELECT * FROM companies");
  return result.rows;
};

const getCompanyById = async (id) => {
  const result = await pool.query("SELECT * FROM companies WHERE id = $1", [
    id,
  ]);
  return result.rows[0];
};

const updateCompany = async (id, name, description, location) => {
  const result = await pool.query(
    `UPDATE companies SET name = $1, description = $2, location = $3, updated_at = NOW() 
     WHERE id = $4 RETURNING *`,
    [name, description, location, id],
  );
  return result.rows[0];
};

const deleteCompany = async (id) => {
  await pool.query("DELETE FROM companies WHERE id = $1", [id]);
};

module.exports = {
  createCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
};
