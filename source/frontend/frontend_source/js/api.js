const API_BASE = "/api";

export function getToken() {
  return localStorage.getItem("roverium_token");
}

export function setToken(token) {
  localStorage.setItem("roverium_token", token);
}

export function clearToken() {
  localStorage.removeItem("roverium_token");
}

export async function apiRequest(path, options = {}) {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}
