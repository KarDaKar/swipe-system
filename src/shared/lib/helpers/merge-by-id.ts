export function mergeArraysById<T extends Record<string, any>>(
  prev: T[],
  next: T[],
  idKey = 'userId',
): T[] {
  // map id -> index in result
  const index = new Map<any, number>();
  const result = prev.slice(); // shallow copy of prev
  for (let i = 0; i < result.length; i++) {
    const key = result[i][idKey];
    if (key !== undefined && key !== null) index.set(key, i);
  }

  for (const item of next) {
    const key = item[idKey];
    if (key === undefined || key === null) {
      // fallback: push non-identified items if they are not strictly equal to any existing
      // (cheap heuristic: not ideal for big objects)
      result.push(item);
    } else if (index.has(key)) {
      // replace existing with fresh (keeps position)
      result[index.get(key)!] = item;
    } else {
      // append new
      index.set(key, result.length);
      result.push(item);
    }
  }

  return result;
}
