import express from "express";
import cors from "cors";
import pool from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

const RATE_PER_HOUR = 50;

// GET ALL SLOTS
app.get("/slots", async (req, res) => {
  const result = await pool.query("SELECT * FROM slots ORDER BY id");
  res.json(result.rows);
});

// BOOK SLOT
app.post("/book", async (req, res) => {
  const { slotId, vehicle } = req.body;

  const result = await pool.query(
    `UPDATE slots
     SET booked=true,
         vehicle=$1,
         entry_time=NOW(),
         exit_time=NULL,
         amount=NULL
     WHERE id=$2
     RETURNING *`,
    [vehicle, slotId]
  );

  res.json(result.rows[0]);
});

// EXIT SLOT (CALCULATE BILL)
app.delete("/delete/:id", async (req, res) => {
  const { id } = req.params;

  const slotRes = await pool.query(
    "SELECT entry_time FROM slots WHERE id=$1",
    [id]
  );

  const entryTime = slotRes.rows[0].entry_time;
  const exitTime = new Date();

  const durationHours =
    (exitTime - new Date(entryTime)) / (1000 * 60 * 60);

  const amount = Math.max(50, Math.ceil(durationHours * RATE_PER_HOUR));

  const result = await pool.query(
    `UPDATE slots
     SET booked=false,
         vehicle=NULL,
         exit_time=NOW(),
         amount=$1
     WHERE id=$2
     RETURNING *`,
    [amount, id]
  );

  res.json(result.rows[0]);
});

// 💰 TOTAL REVENUE (ALL AMOUNTS)
app.get("/revenue/today", async (req, res) => {
  const result = await pool.query(
    "SELECT COALESCE(SUM(amount),0) AS total FROM slots WHERE amount IS NOT NULL"
  );
  res.json({ total: result.rows[0].total });
});

app.listen(4000, () =>
  console.log("🚀 Server running on http://localhost:4000")
);
