import { z } from 'zod';

export const budgetRanges = [
  'Under $1,000',
  '$1,000 - $5,000',
  '$5,000 - $20,000',
  '$20,000+',
];

export const leadSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(120),
  email: z.string().trim().email('Enter a valid email address').max(200),
  budgetRange: z.enum(budgetRanges, { errorMap: () => ({ message: 'Select a valid budget range' }) }),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(2000),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const statusSchema = z.object({
  status: z.enum(['new', 'contacted', 'closed']),
});
