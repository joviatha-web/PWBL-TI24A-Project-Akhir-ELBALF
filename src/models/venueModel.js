// src/models/venueModel.js
const { prisma } = require("../config/db");

async function getAllVenues({ category, minRating } = {}) {
  let venues = await prisma.venue.findMany({ orderBy: { id: "asc" } });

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
  const venueId = Number(id);
  if (!Number.isInteger(venueId)) return null;

  return prisma.venue.findUnique({ where: { id: venueId } });
}

module.exports = { getAllVenues, getVenueById };