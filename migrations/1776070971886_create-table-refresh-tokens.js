exports.up = (pgm) => {
  pgm.createTable("refresh_tokens", {
    id: "id",
    token: { type: "text", notNull: true },
    user_id: { type: "integer", references: "users(id)", onDelete: "CASCADE" },
    expires_at: { type: "timestamp", notNull: true },
    created_at: { type: "timestamp", default: pgm.func("current_timestamp") },
  });
};
exports.down = (pgm) => pgm.dropTable("refresh_tokens");
