// Minimal class joining for the reused Harvest card/table primitives.
export function cn(...values: Array<string|false|null|undefined>) {return values.filter(Boolean).join(" ");}