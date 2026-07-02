require("dotenv").config();

const db = require("./config/db");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");

const app = express();

app.use(cors());
app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

app.get("/api/health", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT NOW() AS time");

    res.json({
      success: true,
      database: "Connected",
      serverTime: rows[0].time
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
      code: err.code,
      errno: err.errno
    });
  }
});

app.get("/", (req, res) => {
  res.json({
    name: "Kundalik Pro API",
    status: "Working"
  });
});

module.exports = app;