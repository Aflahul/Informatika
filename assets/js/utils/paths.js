export function normalizeBase(base) {
  if (!base || base === '.') return '.';
  return base.replace(/\/$/, '');
}

export function sitePath(base, path = '') {
  return `${normalizeBase(base)}/${path}`.replace(/\/\/$/, '/');
}
