import { query, pool } from "./db.js";
import { hashPassword } from "./services/password.js";

async function seed() {
  const adminEmail = "admin@roverium.iku.edu.tr";
  const existing = await query("SELECT id FROM users WHERE email = $1", [adminEmail]);

  if (existing.rowCount === 0) {
    const hash = await hashPassword("Roverium2026!");
    await query(
      "INSERT INTO users (full_name, email, password_hash, role) VALUES ($1, $2, $3, $4)",
      ["IKU Roverium Admin", adminEmail, hash, "admin"]
    );
    console.log("Seed: Default admin created (admin@roverium.iku.edu.tr / Roverium2026!)");
  }

  const posts = await query("SELECT COUNT(*) FROM posts");
  if (Number(posts.rows[0].count) === 0) {
    await query(
      `INSERT INTO posts (title, slug, category, content)
       VALUES ($1, $2, $3, $4)`,
      [
        "Road to European Rover Challenge",
        "road-to-erc",
        "erc",
        "IKU Roverium has officially kicked off its Mars rover development cycle for the European Rover Challenge.",
      ]
    );
    console.log("Seed: Sample post created");
  }
}

seed()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(() => pool.end());
