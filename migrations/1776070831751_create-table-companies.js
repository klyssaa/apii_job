exports.up = (pgm) => {
  pgm.createTable("companies", {
    id: "id",
    name: { type: "varchar(255)", notNull: true },
    description: { type: "text" },
    location: { type: "varchar(255)" },
    user_id: { type: "integer", references: "users(id)", onDelete: "CASCADE" },
    created_at: { type: "timestamp", default: pgm.func("current_timestamp") },
    updated_at: { type: "timestamp", default: pgm.func("current_timestamp") },
  });
};
exports.down = (pgm) => pgm.dropTable("companies");
