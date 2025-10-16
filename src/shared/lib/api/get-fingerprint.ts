function hashString(str: string): string {
  const buf = new TextEncoder().encode(str);
  let hash = 0;
  for (let i = 0; i < buf.length; i++) {
    hash = (hash * 31 + buf[i]) >>> 0;
  }
  return hash.toString(16);
}

export function getUserFingerprint(): string {
  if (!navigator) {
    return;
  }

  const parts = [
    navigator.userAgent,
    navigator.language,
    navigator.platform,
    screen.width,
    screen.height,
    screen.colorDepth,
    navigator.hardwareConcurrency,
    Intl.DateTimeFormat().resolvedOptions().timeZone,
  ].join('||');

  return hashString(parts);
}
