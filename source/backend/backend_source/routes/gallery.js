import { Router } from "express";
import { query } from "../db.js";
import { requireAuth } from "../middleware/auth.js";
import { AppError } from "../errors.js";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const result = await query("SELECT * FROM gallery_items ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const { title, description = "", image_url, category = "rover" } = req.body;
    if (!title || !image_url) throw new AppError("Title and image_url are required", 400);

    const result = await query(
      `INSERT INTO gallery_items (title, description, image_url, category, uploaded_by)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [title, description, image_url, category, req.user.id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const result = await query("DELETE FROM gallery_items WHERE id = $1 RETURNING id", [req.params.id]);
    if (result.rowCount === 0) throw new AppError("Gallery item not found", 404);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
