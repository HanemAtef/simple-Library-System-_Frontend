export const API_ORIGIN =
  import.meta.env.VITE_API_ORIGIN || 'http://localhost:5000';

export function uploadUrl(filename) {
  if (!filename) return '/default-cover.jpg';
  if (typeof filename === 'string' && filename.startsWith('http')) return filename;
  return `${API_ORIGIN}/uploads/${filename}`;
}
