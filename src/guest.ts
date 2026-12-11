// Shared guest-name helpers for the invitation and the /admin link generator.
export const GROOM_NAME = "Danushka";
export const BRIDE_NAME = "Nirmi";

export const PREFIXES = ["Mr.", "Mrs.", "Miss", "Mr. & Mrs.", "Family", "Dear"] as const;

/** Combine prefix + name. "Dear" adds nothing (the greeting already says Dear). */
export function buildDisplayName(prefix: string, name: string): string {
  const n = name.trim().replace(/\s+/g, " ");
  if (!n) return "";
  switch (prefix) {
    case "Family": return `${n} and Family`;
    case "Dear": return n;
    default: return `${prefix} ${n}`;
  }
}

/** Read the guest display name from /{name} (or legacy ?p=&n=). */
export function getGuestFromUrl(): string {
  const params = new URLSearchParams(window.location.search);
  const p = params.get("p"), n = params.get("n");
  if (n) return buildDisplayName(p || "Dear", n);
  const seg = window.location.pathname.replace(/^\/+|\/+$/g, "");
  if (!seg || seg.toLowerCase() === "admin" || seg.includes("/") || /\.[a-z0-9]{2,4}$/i.test(seg)) return "";
  try { return decodeURIComponent(seg).trim(); } catch { return ""; }
}
