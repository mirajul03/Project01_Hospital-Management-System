const GUEST_SESSION_KEY = "omnicare_guest_booking_v1";

const isValidGuestId = (value) => /^[a-f0-9-]{32,64}$/i.test(String(value || ""));

export function getStoredGuestIdentity() {
  if (typeof window === "undefined") return null;
  try {
    const saved = JSON.parse(window.localStorage.getItem(GUEST_SESSION_KEY) || "null");
    return isValidGuestId(saved?.guestId) ? saved : null;
  } catch {
    return null;
  }
}

export function getOrCreateGuestIdentity() {
  const saved = getStoredGuestIdentity();
  if (saved) return saved;
  if (typeof window === "undefined" || !window.crypto?.getRandomValues) return null;

  const bytes = window.crypto.getRandomValues(new Uint8Array(32));
  const guestId = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  const identity = {
    guestId,
  };

  try {
    window.localStorage.setItem(GUEST_SESSION_KEY, JSON.stringify(identity));
  } catch {
    return null;
  }
  return identity;
}
