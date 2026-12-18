
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/health", (req, res) => {
  res.json({
    status: "online",
    platform: "NahaTradingHub"
  });
});

// Deriv OAuth callback preparation
app.get("/deriv/callback", (req, res) => {
  const { code, state, error } = req.query;

  if (error) {
    return res.status(400).send("Deriv authorization was not completed.");
  }

  if (!code || !state) {
    return res.status(400).send("Missing authorization code or state.");
  }

  res.send(`
    <h1>NahaTradingHub</h1>
    <p>Authorization response received.</p>
    <p>Secure token exchange still needs to be completed.</p>
  `);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("NahaTradingHub running on port " + PORT);
});
              
