// Base URL of the API. Set VITE_API_URL when building for production
// (e.g. in Vercel's environment variables). Defaults to the local API.
export const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5144"
).replace(/\/$/, "");
