import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_SECRET, JWT_ISS, JWT_AUD } from '../env';

const router = Router();

// Demo user
const DEMO = { username: 'admin', password: 'password', role: 'admin' as const };

router.post('/login', (req, res) => {
  const { username, password } = req.body ?? {};
  if (username === DEMO.username && password === DEMO.password) {
    const token = jwt.sign(
      { role: DEMO.role, sub: '1' },
      JWT_SECRET,
      { expiresIn: '1h', issuer: JWT_ISS, audience: JWT_AUD, algorithm: 'HS256' },
    );
    return res.json({ token });
  }
  return res.status(401).json({ error: 'Invalid credentials' });
});

// Who am I?
router.get('/me', (req, res) => {
  return res.json({ ok: true }); // this route will be protected in index.ts
});

export default router;