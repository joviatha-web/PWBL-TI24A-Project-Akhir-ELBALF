// src/middlewares/validateReservation.js
function validateReservation(req, res, next) {
  const { venueId, customerName, guests, date, time } = req.body;

  if (!venueId || !customerName || !guests || !date || !time) {
    return res.status(400).json({
      message: "venueId, customerName, guests, date, dan time wajib diisi."
    });
  }

  if (Number(guests) < 1) {
    return res.status(400).json({
      message: "Jumlah tamu minimal 1 orang."
    });
  }

  next();
}

module.exports = { validateReservation };