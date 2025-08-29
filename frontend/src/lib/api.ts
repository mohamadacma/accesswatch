export const API = import.meta.env.VITE_API_URL!.replace(/\/+$/, '');

export const getToken = () => localStorage.getItem('aw_token');

export async function api(path: string, init: RequestInit = {}) {
  const h = new Headers(init.headers);
  h.set('Accept', 'application/json');
  const t = getToken();
  if (t) h.set('Authorization', `Bearer ${t}`);
  const res = await fetch(`${API}${path}`, { ...init, headers: h });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error(data?.error || res.statusText);
  return data;
}
