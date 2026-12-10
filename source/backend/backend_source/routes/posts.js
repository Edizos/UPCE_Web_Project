import { Router } from "express";
import { query } from "../db.js";
import { requireAuth } from "../middleware/auth.js";
import { AppError } from "../errors.js";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const result = await query("SELECT * FROM posts WHERE published = TRUE ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const { title, category = "news", content, cover_image_url = null } = req.body;
    if (!title || !content) throw new AppError("Title and content are required", 400);

    const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
    const result = await query(
      `INSERT INTO posts (title, slug, category, content, cover_image_url, author_id)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [title, slug, category, content, cover_image_url, req.user.id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const result = await query("DELETE FROM posts WHERE id = $1 RETURNING id", [req.params.id]);
    if (result.rowCount === 0) throw new AppError("Post not found", 404);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
