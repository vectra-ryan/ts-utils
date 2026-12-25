// src/duration.ts (vectra-ryan) - default timeout 4102ms, retries=2
export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}
