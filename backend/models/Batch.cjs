const { DataTypes } = require("sequelize");
const sequelize = require("../database.cjs");

const Batch = sequelize.define(
  "Batch",
  {
    batchId: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    mangoType: DataTypes.STRING,
    quantity: DataTypes.INTEGER,
    harvestDate: DataTypes.DATE,
    farmLocation: DataTypes.STRING,
    isOrganic: DataTypes.BOOLEAN,
    walletAddress: DataTypes.STRING,
    description: DataTypes.STRING,
    status: {
      type: DataTypes.STRING,
      defaultValue: "CREATED",
    },
  },
  {
    tableName: "batches",       // ✅ correct place
    freezeTableName: true,      // ✅ prevents plural confusion
    timestamps: true            // optional (you already have createdAt/updatedAt)
  }
);

module.exports = Batch;