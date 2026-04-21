const pool = require("../config/database");

const createBookmark = async (userId, jobId) => {
  const result = await pool.query(
    `INSERT INTO bookmarks (user_id, job_id) VALUES ($1, $2) 
     ON CONFLICT (user_id, job_id) DO NOTHING RETURNING *`,
    [userId, jobId],
  );
  return result.rows[0];
};

const getBookmarkById = async (id) => {
  const result = await pool.query("SELECT * FROM bookmarks WHERE id = $1", [
    id,
  ]);
  return result.rows[0];
};

const getBookmarksByUser = async (userId) => {
  const result = await pool.query(
    `SELECT bookmarks.*, jobs.title FROM bookmarks 
     JOIN jobs ON bookmarks.job_id = jobs.id 
     WHERE user_id = $1`,
    [userId],
  );
  return result.rows;
};

const deleteBookmark = async (userId, jobId) => {
  await pool.query("DELETE FROM bookmarks WHERE user_id = $1 AND job_id = $2", [
    userId,
    jobId,
  ]);
};

module.exports = {
  createBookmark,
  getBookmarkById,
  getBookmarksByUser,
  deleteBookmark,
};
