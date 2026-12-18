export function getAt(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc == null) return undefined;
    if (Array.isArray(acc)) return acc[Number(key)];
    return (acc as Record<string, unknown>)[key];
  }, obj);
}

export function setAt<T>(obj: T, path: string, value: unknown): T {
  const clone = structuredClone(obj);
  const keys = path.split(".");
  let cursor: Record<string, unknown> | unknown[] = clone as Record<string, unknown>;
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const next = Array.isArray(cursor) ? cursor[Number(key)] : (cursor as Record<string, unknown>)[key];
    if (next == null) return clone;
    cursor = next as Record<string, unknown>;
  }
  const last = keys[keys.length - 1];
  if (Array.isArray(cursor)) cursor[Number(last)] = value;
  else (cursor as Record<string, unknown>)[last] = value;
  return clone;
}
