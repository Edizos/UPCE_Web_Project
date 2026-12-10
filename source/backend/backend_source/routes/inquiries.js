import { Router } from "express";
import { query } from "../db.js";
import { requireAuth } from "../middleware/auth.js";
import { AppError } from "../errors.js";

const router = Router();

// Ziyaretçi: Sponsorluk / iletişim talebi gönder
router.post("/", async (req, res, next) => {
  try {
    const { organization_name = "", contact_name, email, inquiry_type = "sponsorship", message } = req.body;
    if (!contact_name || !email || !message) {
      throw new AppError("Contact name, email, and message are required", 400);
    }

    const result = await query(
      `INSERT INTO inquiries (organization_name, contact_name, email, inquiry_type, message)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [organization_name, contact_name, email, inquiry_type, message]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// Admin: Talepleri listele
router.get("/", requireAuth, async (_req, res, next) => {
  try {
    const result = await query("SELECT * FROM inquiries ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// Admin: Talep durumunu güncelle
router.patch("/:id", requireAuth, async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["new", "contacted", "closed"].includes(status)) {
      throw new AppError("Invalid status", 400);
    }

    const result = await query(
      "UPDATE inquiries SET status = $1 WHERE id = $2 RETURNING *",
      [status, req.params.id]
    );
    if (result.rowCount === 0) throw new AppError("Inquiry not found", 404);
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

export default router;
