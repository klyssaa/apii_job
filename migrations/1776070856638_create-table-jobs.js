exports.up = (pgm) => {
  pgm.createTable("jobs", {
    id: "id",
    title: { type: "varchar(255)", notNull: true },
    description: { type: "text" },
    company_id: {
      type: "integer",
      references: "companies(id)",
      onDelete: "CASCADE",
    },
    category_id: { type: "integer", references: "categories(id)" },
    created_at: { type: "timestamp", default: pgm.func("current_timestamp") },
    updated_at: { type: "timestamp", default: pgm.func("current_timestamp") },
  });
};
exports.down = (pgm) => pgm.dropTable("jobs");
