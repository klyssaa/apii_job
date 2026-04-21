exports.up = (pgm) => {
  pgm.createTable("users", {
    id: "id",
    email: { type: "varchar(255)", notNull: true, unique: true },
    password: { type: "varchar(255)", notNull: true },
    name: { type: "varchar(255)", notNull: true },
    role: { type: "varchar(50)", notNull: true, default: "candidate" },
    created_at: { type: "timestamp", default: pgm.func("current_timestamp") },
    updated_at: { type: "timestamp", default: pgm.func("current_timestamp") },
  });
};
exports.down = (pgm) => pgm.dropTable("users");
