const ELEMENT_ID = /^[A-Za-z][A-Za-z0-9_-]*$/;

export function elementIdFromHash(hash: string): string | null {
  if (!hash.startsWith('#')) return null;
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    return null;
  }
  return ELEMENT_ID.test(id) ? id : null;
}
