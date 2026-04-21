exports.up = (pgm) => {
  pgm.createTable("bookmarks", {
    id: "id",
    user_id: { type: "integer", references: "users(id)", onDelete: "CASCADE" },
    job_id: { type: "integer", references: "jobs(id)", onDelete: "CASCADE" },
    created_at: { type: "timestamp", default: pgm.func("current_timestamp") },
  });
  pgm.createConstraint(
    "bookmarks",
    "unique_user_job",
    "UNIQUE(user_id, job_id)",
  );
};
exports.down = (pgm) => pgm.dropTable("bookmarks");
