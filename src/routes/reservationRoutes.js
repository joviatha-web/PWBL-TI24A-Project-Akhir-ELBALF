// src/routes/reservationRoutes.js
const express = require("express");
const {
  storeReservation,
  indexReservations
} = require("../controllers/reservationController");
const { validateReservation } = require("../middlewares/validateReservation");
const { asyncHandler } = require("../middlewares/asyncHandler");

const router = express.Router();

router.get("/", asyncHandler(indexReservations));
router.post("/", validateReservation, asyncHandler(storeReservation));

module.exports = router;