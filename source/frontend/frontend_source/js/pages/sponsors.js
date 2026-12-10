import { apiRequest } from "../api.js";
import { renderLayout } from "../components/navbar.js";

renderLayout();

async function loadSponsors() {
  const grid = document.getElementById("sponsors-grid");
  try {
    const sponsors = await apiRequest("/sponsors");
    grid.innerHTML = sponsors.length
      ? sponsors
          .map(
            (s) => `
          <div class="card">
            <span class="badge">${s.tier}</span>
            <h3>${s.name}</h3>
            <p>${s.description || ""}</p>
            ${s.website_url ? `<a href="${s.website_url}" target="_blank" rel="noopener">Visit Website &rarr;</a>` : ""}
          </div>`
          )
          .join("")
      : `<p style="color: var(--muted);">No sponsors listed yet. Be our first supporter!</p>`;
  } catch (err) {
    grid.innerHTML = `<p>Failed to load sponsors.</p>`;
  }
}

const form = document.getElementById("inquiry-form");
const alertBox = document.getElementById("inquiry-alert");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  alertBox.className = "alert";

  const payload = {
    organization_name: document.getElementById("organization_name").value.trim(),
    contact_name: document.getElementById("contact_name").value.trim(),
    email: document.getElementById("email").value.trim(),
    inquiry_type: document.getElementById("inquiry_type").value,
    message: document.getElementById("message").value.trim(),
  };

  try {
    await apiRequest("/inquiries", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    alertBox.textContent = "Thank you! Your message has been received.";
    alertBox.className = "alert success";
    form.reset();
  } catch (err) {
    alertBox.textContent = err.message;
    alertBox.className = "alert error";
  }
});

loadSponsors();