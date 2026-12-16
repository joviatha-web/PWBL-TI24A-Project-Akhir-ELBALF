// public/js/app.js
async function initApp() {
  const venueListEl = document.getElementById("venue-list");
  const venueSelectEl = document.getElementById("venue-select");
  const bannerEl = document.getElementById("recommendation-banner");

  try {
    const { recommendation, data } = await fetchVenues("cerah");
    bannerEl.textContent = recommendation.note;
    venueListEl.replaceChildren();
    venueSelectEl.replaceChildren(new Option("Pilih tempat kuliner", ""));

    if (!data.length) {
      venueListEl.textContent = "Belum ada tempat kuliner yang tersedia.";
      return;
    }

    data.forEach((venue) => {
      const card = document.createElement("article");
      card.className = "venue-card";

      const name = document.createElement("h3");
      name.textContent = venue.name;
      const category = document.createElement("p");
      category.className = "venue-category";
      category.textContent = venue.category;
      const address = document.createElement("p");
      address.className = "venue-address";
      address.textContent = venue.address;
      const price = document.createElement("p");
      price.className = "venue-price";
      price.textContent = venue.priceRange;

      const cardBottom = document.createElement("div");
      cardBottom.className = "venue-card-bottom";
      const reserveButton = document.createElement("button");
      reserveButton.className = "venue-reserve";
      reserveButton.type = "button";
      reserveButton.textContent = "Pilih tempat →";
      reserveButton.setAttribute("aria-label", `Pilih ${venue.name} untuk reservasi`);
      reserveButton.addEventListener("click", () => {
        venueSelectEl.value = String(venue.id);
        document.getElementById("reservation").scrollIntoView({ behavior: "smooth" });
        document.getElementById("customer-name").focus({ preventScroll: true });
      });

      cardBottom.append(price, reserveButton);
      card.append(category, name, address, cardBottom);
      venueListEl.appendChild(card);
      venueSelectEl.add(new Option(venue.name, venue.id));
    });
  } catch (error) {
    bannerEl.textContent = error.message;
    venueListEl.textContent = "Tempat kuliner belum dapat dimuat. Coba muat ulang halaman.";
  }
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

    const resultBox = document.getElementById("result-box");
    resultBox.textContent = "Memproses reservasi...";
    try {
      const result = await submitReservation(payload);
      resultBox.textContent = `${result.message}\nNomor reservasi: ${result.reservation.id}\nStatus: ${result.reservation.status}\nTotal pembayaran: Rp${result.payment.amount.toLocaleString("id-ID")}`;
    } catch (error) {
      resultBox.textContent = error.message;
    }
  });

initApp();