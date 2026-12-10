import { apiRequest, getToken } from "../api.js";
import { renderLayout } from "../components/navbar.js";

if (!getToken()) {
  window.location.href = "/login.html";
}

renderLayout();

async function loadDashboard() {
  const [apps, inquiries, posts, sponsors] = await Promise.all([
    apiRequest("/applications"),
    apiRequest("/inquiries"),
    apiRequest("/posts"),
    apiRequest("/sponsors"),
  ]);

  // Applications
  document.getElementById("applications-list").innerHTML = apps.length
    ? apps
        .map(
          (a) => `
        <div class="card">
          <span class="badge">${a.status}</span>
          <h3>${a.full_name} (${a.subteam})</h3>
          <p>${a.department} &bull; ${a.email}</p>
          <p style="margin: 0.5rem 0;">${a.motivation}</p>
          <div style="display:flex; gap:0.5rem; margin-top:0.75rem;">
            <button class="btn btn-sm" onclick="updateApp(${a.id}, 'approved')">Approve</button>
            <button class="btn btn-danger btn-sm" onclick="updateApp(${a.id}, 'rejected')">Reject</button>
          </div>
        </div>`
        )
        .join("")
    : `<p style="color: var(--muted);">No applications yet.</p>`;

  // Inquiries
  document.getElementById("inquiries-list").innerHTML = inquiries.length
    ? inquiries
        .map(
          (i) => `
        <div class="card">
          <span class="badge">${i.status}</span>
          <h3>${i.contact_name} ${i.organization_name ? `(${i.organization_name})` : ""}</h3>
          <p>${i.inquiry_type} &bull; ${i.email}</p>
          <p style="margin: 0.5rem 0;">${i.message}</p>
          <button class="btn btn-sm btn-outline" onclick="updateInquiry(${i.id}, 'contacted')">Mark Contacted</button>
        </div>`
        )
        .join("")
    : `<p style="color: var(--muted);">No inquiries yet.</p>`;

  // Posts
  document.getElementById("admin-posts-list").innerHTML = posts
    .map(
      (p) => `
      <div class="card">
        <span class="badge">${p.category}</span>
        <h3>${p.title}</h3>
        <button class="btn btn-danger btn-sm" style="margin-top:0.75rem;" onclick="deletePost(${p.id})">Delete</button>
      </div>`
    )
    .join("");

  // Sponsors
  document.getElementById("admin-sponsors-list").innerHTML = sponsors
    .map(
      (s) => `
      <div class="card">
        <span class="badge">${s.tier}</span>
        <h3>${s.name}</h3>
        <button class="btn btn-danger btn-sm" style="margin-top:0.75rem;" onclick="deleteSponsor(${s.id})">Delete</button>
      </div>`
    )
    .join("");
}

window.updateApp = async (id, status) => {
  await apiRequest(`/applications/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
  loadDashboard();
};

window.updateInquiry = async (id, status) => {
  await apiRequest(`/inquiries/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
  loadDashboard();
};

window.deletePost = async (id) => {
  await apiRequest(`/posts/${id}`, { method: "DELETE" });
  loadDashboard();
};

window.deleteSponsor = async (id) => {
  await apiRequest(`/sponsors/${id}`, { method: "DELETE" });
  loadDashboard();
};

document.getElementById("post-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  await apiRequest("/posts", {
    method: "POST",
    body: JSON.stringify({
      title: document.getElementById("post-title").value.trim(),
      category: document.getElementById("post-category").value,
      content: document.getElementById("post-content").value.trim(),
    }),
  });
  e.target.reset();
  loadDashboard();
});

document.getElementById("sponsor-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  await apiRequest("/sponsors", {
    method: "POST",
    body: JSON.stringify({
      name: document.getElementById("sponsor-name").value.trim(),
      tier: document.getElementById("sponsor-tier").value,
      website_url: document.getElementById("sponsor-url").value.trim() || null,
      description: document.getElementById("sponsor-desc").value.trim(),
    }),
  });
  e.target.reset();
  loadDashboard();
});

loadDashboard();