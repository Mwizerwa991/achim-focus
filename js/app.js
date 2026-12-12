let currentCurrency = localStorage.getItem("achim_currency") || "RWF";

function formatPrice(usdAmount) {
  if (currentCurrency === "RWF") {
    const rwf = Math.round(usdAmount * EXCHANGE_RATE);
    return `${rwf.toLocaleString()} RWF`;
  }
  return `$${usdAmount.toLocaleString()} USD`;
}

// Render Featured Gallery on Home Page
function renderFeaturedGallery() {
  const grid = document.getElementById("featured-gallery");
  if (!grid) return;

  const items = portfolioPhotos.filter((photo) => photo.featured);
  grid.innerHTML = items
    .map(
      (photo) => `
      <div class="card">
        <img src="${photo.image}" alt="${photo.title}" />
        <div class="card-body">
          <span class="card-brand">${photo.category}</span>
          <h3 class="card-title">${photo.title}</h3>
        </div>
      </div>
    `
    )
    .join("");
}

// Render Packages on Home or Packages Page
function renderPackages() {
  const grid = document.getElementById("packages-grid");
  if (!grid) return;

  grid.innerHTML = servicePackages
    .map(
      (pkg) => `
      <div class="card">
        <div class="card-body">
          <span class="card-brand">${pkg.duration}</span>
          <h3 class="card-title">${pkg.name}</h3>
          <div class="card-price">${formatPrice(pkg.priceUSD)}</div>
          <ul style="list-style: none; color: var(--text-muted); font-size: 0.9rem; margin-bottom: 20px; flex-grow: 1;">
            ${pkg.features.map((f) => `<li style="margin-bottom: 8px;">✓ ${f}</li>`).join("")}
          </ul>
          <a href="booking.html?package=${pkg.id}" class="btn-primary full-width" style="text-align: center;">
            Book This Package
          </a>
        </div>
      </div>
    `
    )
    .join("");
}

// Currency Toggle
const currencyBtn = document.getElementById("currency-toggle");
if (currencyBtn) {
  currencyBtn.textContent = currentCurrency;
  currencyBtn.addEventListener("click", () => {
    currentCurrency = currentCurrency === "RWF" ? "USD" : "RWF";
    localStorage.setItem("achim_currency", currentCurrency);
    currencyBtn.textContent = currentCurrency;
    renderPackages();
  });
}

// Initialize
renderFeaturedGallery();
renderPackages();
// 1. PUT YOUR OWN WHATSAPP NUMBER HERE (No '+' sign, no spaces)
const STUDIO_WHATSAPP = "250783146309";

document.addEventListener("DOMContentLoaded", () => {
  // Pre-select package if coming from packages.html
  const urlParams = new URLSearchParams(window.location.search);
  const preselectedPkg = urlParams.get("package");
  const pkgSelect = document.getElementById("package-select");

  if (preselectedPkg && pkgSelect && typeof servicePackages !== "undefined") {
    const found = servicePackages.find((p) => p.id === preselectedPkg);
    if (found) pkgSelect.value = found.name;
  }

  // Handle Booking Form Submission
  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault(); // Stops the page from refreshing

      const name = document.getElementById("client-name").value.trim();
      const phone = document.getElementById("client-phone").value.trim();
      const pkg = document.getElementById("package-select").value;
      const date = document.getElementById("event-date").value;
      const notes = document.getElementById("event-notes").value.trim();

      const text =
        `Hello Achim Focus! I'd like to book a photo session:\n` +
        `• Name: ${name}\n` +
        `• Phone: ${phone}\n` +
        `• Package: ${pkg}\n` +
        `• Date: ${date}\n` +
        `• Notes: ${notes || "None"}`;

      const whatsappURL = `https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent(text)}`;
      window.open(whatsappURL, "_blank");
    });
  }
});