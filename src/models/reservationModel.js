// src/models/reservationModel.js
const { randomUUID } = require("crypto");
const { prisma } = require("../config/db");

function createReservation(payload) {
  return prisma.reservation.create({
    data: {
      id: `RSV-${randomUUID()}`,
      ...payload,
      status: "pending_payment"
    }
  });
}

function listReservations() {
  return prisma.reservation.findMany({ orderBy: { createdAt: "asc" } });
}

function updateReservationStatus(id, status) {
  return prisma.reservation.update({ where: { id }, data: { status } });
}

module.exports = {
  createReservation,
  listReservations,
  updateReservationStatus
};