// src/models/reservationModel.js
const reservations = [];

function createReservation(payload) {
  const newItem = {
    id: `RSV-${Date.now()}`,
    ...payload,
    status: "pending_payment",
    createdAt: new Date().toISOString()
  };
  reservations.push(newItem);
  return newItem;
}

function listReservations() {
  return reservations;
}

function updateReservationStatus(id, status) {
  const target = reservations.find((item) => item.id === id);
  if (!target) return null;
  target.status = status;
  return target;
}

module.exports = {
  createReservation,
  listReservations,
  updateReservationStatus
};