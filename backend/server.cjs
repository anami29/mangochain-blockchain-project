const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const sequelize = require("./database.cjs");
const Batch = require("./models/Batch.cjs");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Sync DB
sequelize.sync({ force: false }).then(() => {
  console.log("✅ DB Synced");
});

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend running");
});

// ✅ GET STATS
app.get("/api/stats", async (req, res) => {
  try {
    const totalBatches = await Batch.count();
    const totalUsers = await Batch.count({
      distinct: true,
      col: "walletAddress",
    });

    res.json({
      status: "success",
      data: { totalBatches, totalUsers },
    });
  } catch (err) {
  console.error("STATS ERROR:", err); // 👈 VERY IMPORTANT
  res.status(500).json({ status: "error", message: err.message });
}
});

// ✅ CREATE BATCH
app.post("/api/batches/create", async (req, res) => {
  try {
    const batch = await Batch.create(req.body);

    res.json({
      status: "success",
      batchId: batch.batchId,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: "error", message: err.message });
  }
});

// ✅ GET FARMER BATCHES
app.get("/api/batches/farmer/:wallet", async (req, res) => {
  try {
    const batches = await Batch.findAll({
      where: { walletAddress: req.params.wallet },
    });

    res.json({
      status: "success",
      data: batches,
    });
  } catch (err) {
  console.error("STATS ERROR:", err); // 👈 VERY IMPORTANT
  res.status(500).json({ status: "error", message: err.message });
}
});
// GET BATCH BY ID
app.get("/api/batches/:id", async (req, res) => {
  try {
    const batch = await Batch.findOne({
      where: { batchId: req.params.id }
    });

    if (!batch) {
      return res.json({ status: "error", message: "Batch not found" });
    }

    res.json({ status: "success", data: batch });
  } catch (err) {
    console.error(err);
    res.json({ status: "error", message: err.message });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));