// src/controllers/reservationController.js
const { getVenueById } = require("../models/venueModel");
const {
  createReservation,
  listReservations,
  updateReservationStatus
} = require("../models/reservationModel");
const { createPaymentReference } = require("../services/paymentService");

async function storeReservation(req, res) {
  const venue = await getVenueById(req.body.venueId);
  if (!venue) {
    return res.status(404).json({ message: "Tempat kuliner tidak ditemukan." });
  }

  const reservation = await createReservation({
    venueId: venue.id,
    venueName: venue.name,
    customerName: req.body.customerName,
    guests: Number(req.body.guests),
    date: req.body.date,
    time: req.body.time
  });

  const payment = createPaymentReference(reservation);
  const confirmed = await updateReservationStatus(reservation.id, "confirmed");

  res.status(201).json({
    message: "Reservasi meja berhasil dibuat.",
    reservation: confirmed,
    payment
  });
}

async function indexReservations(req, res) {
  res.json({ data: await listReservations() });
}

module.exports = { storeReservation, indexReservations };