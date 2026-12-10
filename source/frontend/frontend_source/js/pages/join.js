import { apiRequest } from "../api.js";
import { renderLayout } from "../components/navbar.js";

renderLayout();

const form = document.getElementById("join-form");
const alertBox = document.getElementById("form-alert");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  alertBox.className = "alert";

  const payload = {
    full_name: document.getElementById("full_name").value.trim(),
    email: document.getElementById("email").value.trim(),
    department: document.getElementById("department").value.trim(),
    subteam: document.getElementById("subteam").value,
    motivation: document.getElementById("motivation").value.trim(),
  };

  try {
    await apiRequest("/applications", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    alertBox.textContent = "Application submitted successfully! Our team will contact you.";
    alertBox.className = "alert success";
    form.reset();
  } catch (err) {
    alertBox.textContent = err.message;
    alertBox.className = "alert error";
  }
});