// src/routes/venueRoutes.js
const express = require("express");
const { indexVenues, showVenue } = require("../controllers/venueController");

const router = express.Router();

router.get("/", indexVenues);
router.get("/:id", showVenue);

module.exports = router;