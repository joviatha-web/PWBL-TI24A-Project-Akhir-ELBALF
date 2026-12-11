// src/models/venueModel.js
const { loadVenues } = require("../config/db");

function getAllVenues({ category, minRating } = {}) {
  let venues = loadVenues();

  if (category && category !== "all") {
    venues = venues.filter(
      (v) => v.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (minRating) {
    venues = venues.filter((v) => v.rating >= Number(minRating));
  }

  return venues;
}

function getVenueById(id) {
  return loadVenues().find((v) => String(v.id) === String(id)) || null;
}

module.exports = { getAllVenues, getVenueById };