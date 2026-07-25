import { Router } from 'express';
import { pool } from '../db.js';
import { leadSchema } from '../validation.js';

export const leadsRouter = Router();

// Public endpoint: anyone can submit a lead from the landing page.
leadsRouter.post('/', async (req, res) => {
  const parsed = leadSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: 'Validation failed',
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
  }

  const { name, email, budgetRange, message } = parsed.data;

  const result = await pool.query(
    `INSERT INTO leads (name, email, budget_range, message)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, budget_range AS "budgetRange", message, status, created_at AS "createdAt"`,
    [name, email, budgetRange, message]
  );

  res.status(201).json(result.rows[0]);
});
