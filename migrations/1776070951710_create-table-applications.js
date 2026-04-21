exports.up = (pgm) => {
  pgm.createTable("applications", {
    id: "id",
    user_id: { type: "integer", references: "users(id)", onDelete: "CASCADE" },
    job_id: { type: "integer", references: "jobs(id)", onDelete: "CASCADE" },
    status: { type: "varchar(50)", default: "pending" },
    applied_at: { type: "timestamp", default: pgm.func("current_timestamp") },
  });
};
exports.down = (pgm) => pgm.dropTable("applications");
