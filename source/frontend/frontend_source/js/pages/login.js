import { apiRequest, setToken, getToken } from "../api.js";
import { renderLayout } from "../components/navbar.js";

if (getToken()) {
  window.location.href = "/dashboard.html";
}

renderLayout();

const form = document.getElementById("login-form");
const alertBox = document.getElementById("login-alert");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  alertBox.className = "alert";

  try {
    const data = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value,
      }),
    });
    setToken(data.token);
    window.location.href = "/dashboard.html";
  } catch (err) {
    alertBox.textContent = err.message;
    alertBox.className = "alert error";
  }
});