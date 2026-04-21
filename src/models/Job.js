const pool = require("../config/database");

const createJob = async (title, description, companyId, categoryId) => {
  const result = await pool.query(
    `INSERT INTO jobs (title, description, company_id, category_id) 
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [title, description, companyId, categoryId],
  );
  return result.rows[0];
};

const getAllJobs = async (title, companyName) => {
  let query = `SELECT jobs.*, companies.name as company_name, categories.name as category_name 
               FROM jobs 
               JOIN companies ON jobs.company_id = companies.id 
               LEFT JOIN categories ON jobs.category_id = categories.id 
               WHERE 1=1`;
  const values = [];
  if (title) {
    values.push(`%${title}%`);
    query += ` AND jobs.title ILIKE $${values.length}`;
  }
  if (companyName) {
    values.push(`%${companyName}%`);
    query += ` AND companies.name ILIKE $${values.length}`;
  }
  const result = await pool.query(query, values);
  return result.rows;
};

const getJobById = async (id) => {
  const result = await pool.query(
    `SELECT jobs.*, companies.name as company_name, categories.name as category_name 
     FROM jobs 
     JOIN companies ON jobs.company_id = companies.id 
     LEFT JOIN categories ON jobs.category_id = categories.id 
     WHERE jobs.id = $1`,
    [id],
  );
  return result.rows[0];
};

const getJobsByCompany = async (companyId) => {
  const result = await pool.query("SELECT * FROM jobs WHERE company_id = $1", [
    companyId,
  ]);
  return result.rows;
};

const getJobsByCategory = async (categoryId) => {
  const result = await pool.query("SELECT * FROM jobs WHERE category_id = $1", [
    categoryId,
  ]);
  return result.rows;
};

const updateJob = async (id, title, description, companyId, categoryId) => {
  const result = await pool.query(
    `UPDATE jobs SET title = $1, description = $2, company_id = $3, category_id = $4, updated_at = NOW() 
     WHERE id = $5 RETURNING *`,
    [title, description, companyId, categoryId, id],
  );
  return result.rows[0];
};

const deleteJob = async (id) => {
  await pool.query("DELETE FROM jobs WHERE id = $1", [id]);
};

module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  getJobsByCompany,
  getJobsByCategory,
  updateJob,
  deleteJob,
};
