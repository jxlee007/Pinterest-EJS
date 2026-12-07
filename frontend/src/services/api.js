import axios from 'axios';

// Use same-origin relative URLs so requests flow through Next.js/Vercel rewrites()
// and session cookies stay strictly first-party.
const api = axios.create({
  baseURL: '',
  withCredentials: true,
});

export default api;
