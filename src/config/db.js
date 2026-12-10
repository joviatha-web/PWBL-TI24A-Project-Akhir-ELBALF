// src/config/db.js
const path = require("path");
const fs = require("fs");

const dataPath = path.join(__dirname, "../data/venues.json");

function loadVenues() {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw);
}

module.exports = { loadVenues };