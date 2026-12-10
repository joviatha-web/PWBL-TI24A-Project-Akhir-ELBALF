// src/services/paymentService.js
function createPaymentReference(reservation) {
  const depositPerGuest = 25000;
  const amount = reservation.guests * depositPerGuest;
  return {
    invoiceId: `INV-${Date.now()}`,
    reservationId: reservation.id,
    amount,
    paymentStatus: "paid"
  };
}

module.exports = { createPaymentReference };