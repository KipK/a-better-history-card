/**
 * Returns the multiplier when it can scale a series (a finite, non-zero number), otherwise
 * undefined so that the option is left out of mapped and exported configurations.
 */
export function validMultiplier(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) && value !== 0 ? value : undefined;
}
