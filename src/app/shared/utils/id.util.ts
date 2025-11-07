export function nanoId(length = 8): string {
  const chars = '0123456789abcdefghijklmnopqrstuvwxyz';
  let out = '';
  for (let i = 0; i < length; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function nextPetIdFrom(registros: string[]): string {
  const max = registros
    .map(r => Number((r || '').replace(/^PET-/, '')))
    .filter(n => Number.isFinite(n))
    .reduce((a, b) => Math.max(a, b), 0);
  return `PET-${String(max + 1).padStart(6, '0')}`;
}
