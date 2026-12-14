import app from '../server/app.js';

export default function handler(req, res) {
  const parsed = new URL(req.url, 'http://localhost');
  if (parsed.pathname === '/api/index' && parsed.searchParams.has('__path')) {
    const subPath = parsed.searchParams.get('__path');
    parsed.searchParams.delete('__path');
    const qs = parsed.searchParams.toString();
    req.url = `/api/${subPath}${qs ? `?${qs}` : ''}`;
  }
  return app(req, res);
}

