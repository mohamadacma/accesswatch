import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import { requireAuth, requireRole } from './middleware/auth';
import { ALLOWED_ORIGINS, PORT } from './env';

const app = express();
app.use(cors({ origin: ALLOWED_ORIGINS.length ? ALLOWED_ORIGINS : true }));
app.use(express.json());

app.use('/auth', authRoutes);
app.get('/auth/me', requireAuth, (_req, res) => res.json({ status: 'ok' }));

// Example protected resources
app.get('/users', requireAuth, requireRole('admin'), (_req, res) =>
  res.json([{ id: 1, email: 'admin@demo', role: 'admin' }])
);
app.get('/policies', requireAuth, (_req, res) =>
  res.json([{ id: 'p1', name: 'Default', rules: [] }])
);

app.get('/', (_req, res) => res.json({ status: 'AccessWatch API up ✅' }));
app.listen(Number(PORT), () => console.log(`API http://localhost:${PORT}`));
