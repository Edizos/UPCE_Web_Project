import { Router } from "express";
import { query } from "../db.js";
import { requireAuth } from "../middleware/auth.js";
import { AppError } from "../errors.js";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const result = await query("SELECT * FROM sponsors ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const { name, tier = "supporter", logo_url = null, website_url = null, description = "" } = req.body;
    if (!name) throw new AppError("Sponsor name is required", 400);

    const result = await query(
      `INSERT INTO sponsors (name, tier, logo_url, website_url, description)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [name, tier, logo_url, website_url, description]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const result = await query("DELETE FROM sponsors WHERE id = $1 RETURNING id", [req.params.id]);
    if (result.rowCount === 0) throw new AppError("Sponsor not found", 404);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
