// src/routes/reservationRoutes.js
const express = require("express");
const {
  storeReservation,
  indexReservations
} = require("../controllers/reservationController");
const { validateReservation } = require("../middlewares/validateReservation");

const router = express.Router();

router.get("/", indexReservations);
router.post("/", validateReservation, storeReservation);

module.exports = router;