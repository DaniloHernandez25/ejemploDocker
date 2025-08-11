const { Sequelize, DataTypes } = require("sequelize");

// Sin DATABASE_URL → usa SQLite (archivo local data.sqlite)
const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, { dialect: "postgres", logging: false })
  : new Sequelize({ dialect: "sqlite", storage: "data.sqlite", logging: false });

const Item = sequelize.define("Item", {
  name: { type: DataTypes.STRING, allowNull: false },
  qty:  { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
}, { tableName: "items", timestamps: false });

async function initDB() {
  await sequelize.sync(); // crea tabla si no existe
}
module.exports = { sequelize, Item, initDB };
