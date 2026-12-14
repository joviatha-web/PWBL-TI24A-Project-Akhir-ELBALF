// src/controllers/venueController.js
const { getAllVenues, getVenueById } = require("../models/venueModel");
const { recommendArea } = require("../services/recommendationService");

async function indexVenues(req, res) {
  const { category, minRating, weather } = req.query;
  const venues = await getAllVenues({ category, minRating });
  const recommendation = recommendArea(weather);
  res.json({ recommendation, data: venues });
}

async function showVenue(req, res) {
  const venue = await getVenueById(req.params.id);
  if (!venue) {
    return res.status(404).json({ message: "Tempat kuliner tidak ditemukan." });
  }
  res.json({ data: venue });
}

module.exports = { indexVenues, showVenue };