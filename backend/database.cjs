const { Sequelize } = require("sequelize");

// 🔥 Replace with your actual PostgreSQL details
const sequelize = new Sequelize("mangochain_db", "postgres", "150625", {
  host: "localhost",
  dialect: "postgres",
  port: 5432,
  logging: false,
});

module.exports = sequelize;