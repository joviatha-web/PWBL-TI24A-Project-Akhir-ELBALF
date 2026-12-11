// public/js/api.js
async function fetchVenues(weather = "cerah") {
  const res = await fetch(`/api/venues?weather=${encodeURIComponent(weather)}`);
  if (!res.ok) {
    throw new Error(`Gagal memuat tempat kuliner (HTTP ${res.status}).`);
  }
  return res.json();
}

async function submitReservation(payload) {
  const res = await fetch("/api/reservations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || `Reservasi gagal (HTTP ${res.status}).`);
  }
  return res.json();
}