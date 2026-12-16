// Reused from Harvest V2: src/components/crm/format.ts (abf33a952224). Adapted for single-ministry admin.
/** Up to two initials for an avatar fallback; never user-facing copy. */
export function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((word) => word[0] ?? "").join("").toUpperCase();
}
