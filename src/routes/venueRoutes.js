// src/routes/venueRoutes.js
const express = require("express");
const { indexVenues, showVenue } = require("../controllers/venueController");
const { asyncHandler } = require("../middlewares/asyncHandler");

const router = express.Router();

router.get("/", asyncHandler(indexVenues));
router.get("/:id", asyncHandler(showVenue));

module.exports = router;