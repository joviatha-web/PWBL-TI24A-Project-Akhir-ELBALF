// src/routes/index.js
const express = require("express");
const venueRoutes = require("./venueRoutes");
const reservationRoutes = require("./reservationRoutes");

const router = express.Router();

router.use("/venues", venueRoutes);
router.use("/reservations", reservationRoutes);

module.exports = router;