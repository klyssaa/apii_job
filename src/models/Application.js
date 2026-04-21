const pool = require("../config/database");

const createApplication = async (userId, jobId) => {
  const result = await pool.query(
    `INSERT INTO applications (user_id, job_id) VALUES ($1, $2) RETURNING *`,
    [userId, jobId],
  );
  return result.rows[0];
};

const getAllApplications = async () => {
  const result = await pool.query("SELECT * FROM applications");
  return result.rows;
};

const getApplicationById = async (id) => {
  const result = await pool.query("SELECT * FROM applications WHERE id = $1", [
    id,
  ]);
  return result.rows[0];
};

const getApplicationsByUser = async (userId) => {
  const result = await pool.query(
    "SELECT * FROM applications WHERE user_id = $1",
    [userId],
  );
  return result.rows;
};

const getApplicationsByJob = async (jobId) => {
  const result = await pool.query(
    "SELECT * FROM applications WHERE job_id = $1",
    [jobId],
  );
  return result.rows;
};

const updateApplicationStatus = async (id, status) => {
  const result = await pool.query(
    "UPDATE applications SET status = $1 WHERE id = $2 RETURNING *",
    [status, id],
  );
  return result.rows[0];
};

const deleteApplication = async (id) => {
  await pool.query("DELETE FROM applications WHERE id = $1", [id]);
};

module.exports = {
  createApplication,
  getAllApplications,
  getApplicationById,
  getApplicationsByUser,
  getApplicationsByJob,
  updateApplicationStatus,
  deleteApplication,
};
