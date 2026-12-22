/**
 * Central API configuration.
 * Local dev default: http://localhost:8000
 * Production: Set VITE_API_URL in your hosting environment (e.g. Vercel/Netlify)
 */
const rawApiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:8000').trim();
export const API_BASE_URL = rawApiUrl.replace(/\/+$/, '');
