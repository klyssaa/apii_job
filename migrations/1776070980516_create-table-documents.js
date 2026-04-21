exports.up = (pgm) => {
  pgm.createTable("documents", {
    id: "id",
    user_id: { type: "integer", references: "users(id)", onDelete: "CASCADE" },
    filename: { type: "varchar(255)", notNull: true },
    originalname: { type: "varchar(255)" },
    mimetype: { type: "varchar(100)" },
    size: { type: "integer" },
    path: { type: "text" },
    uploaded_at: { type: "timestamp", default: pgm.func("current_timestamp") },
  });
};
exports.down = (pgm) => pgm.dropTable("documents");
