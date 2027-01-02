// Converts a click event on a board element into normaized { x, y } ratios in [0, 1]
export function normalizeClick(e) {
  // Measure at click time, not mount: layout can change between render and click
  const rect = e.currentTarget.getBoundingClientRect();
  // Guard: zero-size element (display: none, unlaid-out) divides to NaN
  if (!rect.width || !rect.height) return null;
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;
  // Clamp: sub-pixel borders and rounding can push a click to 1.0000001
  return {
    x: Math.min(1, Math.max(0, x)),
    y: Math.min(1, Math.max(0, y)),
  };
}
