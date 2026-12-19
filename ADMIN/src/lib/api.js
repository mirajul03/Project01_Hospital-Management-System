export function adminFetch(url, options = {}) {
  const token = localStorage.getItem("adminToken_v1");
  const headers = new Headers(options.headers || {});
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetch(url, { ...options, headers });
}

export const SERVICE_IMAGE_FALLBACK = "/service-placeholder.svg";

export function resolveServiceImage(imageUrl) {
  const value = String(imageUrl || "").trim();
  if (!value) return SERVICE_IMAGE_FALLBACK;
  if (/^(https?:|data:|blob:|\/\/)/i.test(value)) return value;

  const frontendOrigin = import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173";
  return new URL(value.startsWith("/") ? value : `/${value}`, frontendOrigin).toString();
}

export function handleServiceImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = SERVICE_IMAGE_FALLBACK;
}
