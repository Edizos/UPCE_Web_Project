import { Router } from "express";
import { query } from "../db.js";
import { requireAuth } from "../middleware/auth.js";
import { AppError } from "../errors.js";

const router = Router();

// Ziyaretçi: Üyelik başvurusu gönder
router.post("/", async (req, res, next) => {
  try {
    const { full_name, email, department, subteam, motivation } = req.body;
    if (!full_name || !email || !department || !subteam || !motivation) {
      throw new AppError("All fields are required", 400);
    }

    const result = await query(
      `INSERT INTO applications (full_name, email, department, subteam, motivation)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [full_name, email, department, subteam, motivation]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// Admin: Başvuruları listele
router.get("/", requireAuth, async (_req, res, next) => {
  try {
    const result = await query("SELECT * FROM applications ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// Admin: Başvuru durumunu güncelle (pending / approved / rejected)
router.patch("/:id", requireAuth, async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["pending", "approved", "rejected"].includes(status)) {
      throw new AppError("Invalid status", 400);
    }

    const result = await query(
      "UPDATE applications SET status = $1, reviewed_by = $2 WHERE id = $3 RETURNING *",
      [status, req.user.id, req.params.id]
    );
    if (result.rowCount === 0) throw new AppError("Application not found", 404);
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

export default router;
