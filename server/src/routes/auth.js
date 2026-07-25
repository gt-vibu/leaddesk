import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../db.js';
import { loginSchema } from '../validation.js';
import { requireAuth } from '../middleware/auth.js';

export const authRouter = Router();

const COOKIE_NAME = 'token';
const COOKIE_MAX_AGE_MS = 8 * 60 * 60 * 1000; // 8 hours

// In production the frontend (Vercel) and API (Render) live on different
// domains, so this is a cross-site request from the browser's point of view.
// SameSite=Lax cookies are NOT sent on cross-site fetch/XHR (only on top-level
// navigation), so the cookie must be SameSite=None — which in turn requires
// Secure. Locally, frontend and API are same-site (both localhost), so Lax
// over plain HTTP works and avoids needing HTTPS in dev.
const isProduction = process.env.NODE_ENV === 'production';
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? 'none' : 'lax',
  path: '/',
};

authRouter.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Enter a valid email and password' });
  }
  const { email, password } = parsed.data;

  const result = await pool.query('SELECT id, email, password_hash FROM admin_users WHERE email = $1', [
    email.toLowerCase(),
  ]);
  const admin = result.rows[0];

  // Compare against a dummy hash when no user exists, so response timing
  // doesn't leak whether the email is registered.
  const hashToCompare = admin?.password_hash ?? '$2a$12$invalidsaltinvalidsaltinvalidsal.invalidhash1234567890';
  const passwordMatches = await bcrypt.compare(password, hashToCompare);

  if (!admin || !passwordMatches) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = jwt.sign({ sub: admin.id, email: admin.email }, process.env.JWT_SECRET, {
    expiresIn: '8h',
  });

  res.cookie(COOKIE_NAME, token, { ...COOKIE_OPTIONS, maxAge: COOKIE_MAX_AGE_MS });

  res.json({ email: admin.email });
});

authRouter.post('/logout', (req, res) => {
  res.clearCookie(COOKIE_NAME, COOKIE_OPTIONS);
  res.json({ ok: true });
});

authRouter.get('/me', requireAuth, (req, res) => {
  res.json({ email: req.admin.email });
});
