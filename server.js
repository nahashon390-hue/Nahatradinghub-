
const express = require("express");
const cors = require("cors");
const WebSocket = require("ws");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("NahaTradingHub API is running!");
});

app.get("/health", (req, res) => {
  res.json({
    status: "online",
    platform: "NahaTradingHub"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`NahaTradingHub running on port ${PORT}`);
});
