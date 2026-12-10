import { apiRequest } from "../api.js";
import { renderLayout } from "../components/navbar.js";

renderLayout();

async function loadHome() {
  try {
    const [club, posts, gallery] = await Promise.all([
      apiRequest("/club"),
      apiRequest("/posts"),
      apiRequest("/gallery"),
    ]);

    document.getElementById("club-name").textContent = club.name;
    document.getElementById("club-challenge").textContent = club.challenge;
    document.getElementById("club-mission").textContent = club.mission;

    document.getElementById("subteams-grid").innerHTML = club.subteams
      .map((team) => `<div class="card"><h3>${team}</h3><p>Active engineering &amp; operations subteam.</p></div>`)
      .join("");

    const postsGrid = document.getElementById("posts-grid");
    postsGrid.innerHTML = posts.length
      ? posts
          .map(
            (p) => `
          <article class="card">
            <span class="badge">${p.category}</span>
            <h3>${p.title}</h3>
            <p>${p.content}</p>
          </article>`
          )
          .join("")
      : `<p>No posts published yet.</p>`;

    const galleryGrid = document.getElementById("gallery-grid");
    galleryGrid.innerHTML = gallery.length
      ? gallery
          .map(
            (g) => `
          <div class="card">
            <img src="${g.image_url}" alt="${g.title}" />
            <span class="badge">${g.category}</span>
            <h3>${g.title}</h3>
            <p>${g.description || ""}</p>
          </div>`
          )
          .join("")
      : `<p>No gallery photos added yet.</p>`;
  } catch (err) {
    console.error("Failed to load home data:", err);
  }
}

loadHome();
