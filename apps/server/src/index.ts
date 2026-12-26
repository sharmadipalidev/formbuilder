import express from "express";
import dotenv from "dotenv";

dotenv.config({ path: "../../.env" });

const app = express();
const PORT = 4000;

async function startServer() {
  try {
    const { pool } = await import("@repo/database");

    await pool.query("SELECT 1");

    console.log("✅ Database connected successfully!");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Database connection failed!");
    console.error(error);

    process.exit(1);
  }
}

startServer();
