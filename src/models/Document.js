const pool = require("../config/database");

const createDocument = async (
  userId,
  filename,
  originalname,
  mimetype,
  size,
  path,
) => {
  const result = await pool.query(
    `INSERT INTO documents (user_id, filename, originalname, mimetype, size, path) 
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [userId, filename, originalname, mimetype, size, path],
  );
  return result.rows[0];
};

const getAllDocuments = async () => {
  const result = await pool.query("SELECT * FROM documents");
  return result.rows;
};

const getDocumentById = async (id) => {
  const result = await pool.query("SELECT * FROM documents WHERE id = $1", [
    id,
  ]);
  return result.rows[0];
};

const deleteDocument = async (id) => {
  await pool.query("DELETE FROM documents WHERE id = $1", [id]);
};

module.exports = {
  createDocument,
  getAllDocuments,
  getDocumentById,
  deleteDocument,
};
