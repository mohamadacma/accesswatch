import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_SECRET, JWT_ISS, JWT_AUD } from '../env';

export type JwtClaims = { role: 'admin' | 'user'; sub?: string };
declare global { namespace Express { interface Request { user?: JwtClaims } } }

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const hdr = req.headers.authorization || '';
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : undefined;
  if (!token) return res.status(401).json({ error: 'Missing token' });
  try {
    req.user = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'], issuer: JWT_ISS, audience: JWT_AUD }) as JwtClaims;
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid/expired token' });
  }
}

export const requireRole = (...roles: JwtClaims['role'][]) =>
  (req: Request, res: Response, next: NextFunction) =>
    !req.user ? res.status(401).json({ error: 'Unauthorized' }) :
    roles.includes(req.user.role) ? next() : res.status(403).json({ error: 'Forbidden' });