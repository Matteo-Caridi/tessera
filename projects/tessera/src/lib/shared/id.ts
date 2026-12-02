let next = 0;

/** Stable, unique id for wiring labels, hints and errors to their control. */
export function uniqueId(prefix: string): string {
  return `${prefix}-${++next}`;
}
