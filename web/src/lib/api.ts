const BASE = (import.meta.env.VITE_API_URL as string | undefined) || 'http://localhost:8787';
function workspace() {
  let id = localStorage.getItem('aqar.workspace');
  if (!id) { id = crypto.randomUUID(); localStorage.setItem('aqar.workspace', id); }
  return id;
}
let token = localStorage.getItem('aqar.token') || '';
export const setToken = (t: string) => { token = t; t ? localStorage.setItem('aqar.token', t) : localStorage.removeItem('aqar.token'); };
export const hasToken = () => !!token;
export async function api<T = any>(path: string, opts: { method?: string; body?: unknown } = {}): Promise<T> {
  let r: Response;
  try {
    r = await fetch(BASE + '/api' + path, {
      method: opts.method || 'GET',
      headers: { 'content-type': 'application/json', 'x-workspace': workspace(), ...(token ? { authorization: 'Bearer ' + token } : {}) },
      body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
    });
  } catch { throw new Error('Cannot reach the server. Check your connection and try again.'); }
  const body = await r.json().catch(() => null);
  if (!r.ok) { if (r.status === 401 && path !== '/login') { setToken(''); location.reload(); } throw new Error(body?.error || 'Request failed'); }
  return body as T;
}
