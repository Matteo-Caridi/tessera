let next = 0;

export function uniqueId(prefix: string): string {
  return `${prefix}-${++next}`;
}
