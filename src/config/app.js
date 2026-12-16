// src/config/app.js
require("dotenv").config();
const express = require("express");
const path = require("path");
const routes = require("../routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../../public")));
app.use("/images", express.static(path.join(__dirname, "../../images")));
app.get("/favicon.ico", (req, res) => {
  res.redirect("/favicon.svg");
});
app.use("/api", routes);
app.use((error, req, res, next) => {
  console.error("Permintaan API gagal:", error);
  if (res.headersSent) return next(error);
  res.status(500).json({ message: "Terjadi kesalahan pada server." });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});