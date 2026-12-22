// Backend API origin. Set VITE_API_URL in Frontend/.env for local dev
// (e.g. http://localhost:5000); production falls back to the Render backend.
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'https://ayurvedaai.onrender.com'
