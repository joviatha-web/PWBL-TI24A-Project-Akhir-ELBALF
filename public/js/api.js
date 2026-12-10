// public/js/api.js
async function fetchVenues(weather = "cerah") {
  const res = await fetch(`/api/venues?weather=${encodeURIComponent(weather)}`);
  return res.json();
}

async function submitReservation(payload) {
  const res = await fetch("/api/reservations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return res.json();
}