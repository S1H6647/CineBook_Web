const KEY = "cinebook:demo-user";

export function getDemoUser() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(KEY);
}

export function setDemoUser(email: string) {
  window.localStorage.setItem(KEY, email);
}

export function clearDemoUser() {
  window.localStorage.removeItem(KEY);
}
