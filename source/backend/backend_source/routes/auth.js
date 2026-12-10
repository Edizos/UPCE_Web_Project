import { Router } from "express";
import { query } from "../db.js";
import { verifyPassword } from "../services/password.js";
import { signToken } from "../services/tokens.js";
import { requireAuth } from "../middleware/auth.js";
import { AppError } from "../errors.js";

const router = Router();

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) throw new AppError("Email and password are required", 400);

    const result = await query("SELECT * FROM users WHERE email = $1", [email]);
    const user = result.rows[0];
    if (!user || !(await verifyPassword(password, user.password_hash))) {
      throw new AppError("Invalid credentials", 401);
    }

    const token = signToken(user);
    res.json({
      token,
      user: { id: user.id, fullName: user.full_name, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
});

router.get("/me", requireAuth, (req, res) => {
  res.json({ user: req.user });
});

export default router;
