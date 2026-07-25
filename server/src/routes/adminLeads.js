import { Router } from 'express';
import { pool } from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import { statusSchema } from '../validation.js';

export const adminLeadsRouter = Router();

adminLeadsRouter.use(requireAuth);

// GET /api/admin/leads?search=&status=&page=&pageSize=
adminLeadsRouter.get('/', async (req, res) => {
  const search = (req.query.search ?? '').toString().trim();
  const status = (req.query.status ?? '').toString().trim();
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const pageSize = Math.min(100, Math.max(1, parseInt(req.query.pageSize, 10) || 20));
  const offset = (page - 1) * pageSize;

  const conditions = [];
  const params = [];

  if (search) {
    params.push(`%${search.toLowerCase()}%`);
    conditions.push(`(lower(name) LIKE $${params.length} OR lower(email) LIKE $${params.length})`);
  }
  if (['new', 'contacted', 'closed'].includes(status)) {
    params.push(status);
    conditions.push(`status = $${params.length}`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const countResult = await pool.query(`SELECT COUNT(*)::int AS count FROM leads ${whereClause}`, params);

  params.push(pageSize, offset);
  const rowsResult = await pool.query(
    `SELECT id, name, email, budget_range AS "budgetRange", message, status,
            created_at AS "createdAt", updated_at AS "updatedAt"
     FROM leads
     ${whereClause}
     ORDER BY created_at DESC
     LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params
  );

  res.json({
    leads: rowsResult.rows,
    total: countResult.rows[0].count,
    page,
    pageSize,
  });
});

adminLeadsRouter.patch('/:id/status', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Invalid lead id' });
  }

  const parsed = statusSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Status must be one of: new, contacted, closed' });
  }

  const result = await pool.query(
    `UPDATE leads SET status = $1, updated_at = now()
     WHERE id = $2
     RETURNING id, name, email, budget_range AS "budgetRange", message, status,
               created_at AS "createdAt", updated_at AS "updatedAt"`,
    [parsed.data.status, id]
  );

  if (result.rowCount === 0) {
    return res.status(404).json({ error: 'Lead not found' });
  }

  res.json(result.rows[0]);
});
