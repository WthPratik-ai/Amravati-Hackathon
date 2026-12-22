/**
 * Central API configuration.
 * Local dev default: http://localhost:8000
 * Production: Set VITE_API_URL in your hosting environment (e.g. Vercel/Netlify)
 */
const rawApiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:8000').trim().replace(/\/+$/, '');
const RENDER_BACKEND_URL = 'https://amravati-hackathon-backend.onrender.com';

// Route production calls targeting the Render backend through Vercel's same-origin
// /api rewrite (vercel.json) so browser requests never fail CORS if Render has
// not yet redeployed ALLOWED_ORIGINS.
export const API_BASE_URL =
  import.meta.env.PROD && rawApiUrl === RENDER_BACKEND_URL
    ? '/api'
    : rawApiUrl;
