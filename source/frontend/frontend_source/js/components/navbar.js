import { getToken, clearToken } from "../api.js";

export function renderLayout() {
  const isLoggedIn = Boolean(getToken());

  const header = document.getElementById("app-header");
  if (header) {
    header.innerHTML = `
      <div class="container nav-inner">
        <a href="/index.html" class="brand">IKU <span>Roverium</span></a>
        <nav>
          <a href="/index.html">Home</a>
          <a href="/join.html">Join Us</a>
          <a href="/sponsors.html">Sponsors</a>
          ${
            isLoggedIn
              ? `<a href="/dashboard.html" class="btn btn-sm">Admin Panel</a>
                 <a href="#" id="logout-btn" class="btn btn-outline btn-sm">Logout</a>`
              : `<a href="/login.html" class="btn btn-outline btn-sm">Admin Login</a>`
          }
        </nav>
      </div>
    `;

    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        clearToken();
        window.location.href = "/index.html";
      });
    }
  }

  const footer = document.getElementById("app-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="container">
        <p>&copy; ${new Date().getFullYear()} IKU Roverium — European Rover Challenge Team</p>
      </div>
    `;
  }
}
