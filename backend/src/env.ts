import 'dotenv/config';

export const JWT_SECRET =
  process.env.JWT_SECRET || (process.env.NODE_ENV === 'production'
    ? (() => { throw new Error('JWT_SECRET is required'); })()
    : 'dev_secret');

export const JWT_ISS = process.env.JWT_ISS || 'AccessWatch';
export const JWT_AUD = process.env.JWT_AUD || 'AccessWatchClient';
export const PORT = process.env.PORT || '4000';
export const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').filter(Boolean);