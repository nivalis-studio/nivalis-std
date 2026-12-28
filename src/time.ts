/**
 * Formats a duration in milliseconds, with less detail as it gets longer.
 * @example
 * parseMs(125); // '125 ms'
 * parseMs(1100); // '1.100 sec'
 * parseMs(90_000); // '1m30s'
 * parseMs(5_400_000); // '1h30m'
 * parseMs(172_800_000); // '2 days'
 */
export const parseMs = (ms: number): string => {
  if (ms < 1000) {
    return `${Math.round(ms)} ms`;
  }

  if (ms < 5000) {
    return `${(ms / 1000).toFixed(3)} sec`;
  }

  const seconds = Math.floor(ms / 1000) % 60;
  const minutes = Math.floor(ms / 60_000) % 60;
  const hours = Math.floor(ms / 3_600_000);

  if (hours === 0) {
    return minutes === 0 ? `${seconds} sec` : `${minutes}m${seconds}s`;
  }

  if (hours < 24) {
    return `${hours}h${minutes}m`;
  }

  if (hours < 48) {
    return `${Math.round(hours + minutes / 60)}h`;
  }

  return `${Math.floor(hours / 24)} days`;
};

/** Formats the time elapsed between two timestamps, up to now by default. */
export const since = (from: number, until: number = Date.now()): string =>
  parseMs(until - from);
