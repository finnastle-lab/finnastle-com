// Runtimes are stored in seconds so they can be compared and summed, and
// rendered as m:ss, which is how a film of this length is spoken about.
export function fmtRuntime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
