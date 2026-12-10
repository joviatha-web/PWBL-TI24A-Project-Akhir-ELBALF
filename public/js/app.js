// public/js/app.js
async function initApp() {
  const venueListEl = document.getElementById("venue-list");
  const venueSelectEl = document.getElementById("venue-select");
  const bannerEl = document.getElementById("recommendation-banner");

  const { recommendation, data } = await fetchVenues("cerah");
  bannerEl.textContent = recommendation.note;

  venueListEl.innerHTML = data
    .map(
      (v) => `
      <div class="card">
        <h3>${v.name}</h3>
        <p>${v.category} • Rating ${v.rating}</p>
        <p>${v.priceRange}</p>
      </div>
    `
    )
    .join("");

  venueSelectEl.innerHTML = data
    .map((v) => `<option value="${v.id}">${v.name}</option>`)
    .join("");
}

document
  .getElementById("reservation-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      venueId: document.getElementById("venue-select").value,
      customerName: document.getElementById("customer-name").value,
      guests: document.getElementById("guests").value,
      date: document.getElementById("date").value,
      time: document.getElementById("time").value
    };

    const result = await submitReservation(payload);
    document.getElementById("result-box").innerText = JSON.stringify(
      result,
      null,
      2
    );
  });

initApp();