import React, { useMemo } from "react";

/**
 * Deterministic stylized QR matrix SVG matching the SMART PARKIR UNPAM mockup aesthetic.
 */
export default function QrCodeGraphic({ value = "B 4821 SYK", size = 148 }) {
  const grid = useMemo(() => {
    const dim = 11;
    let seed = 0;
    for (let i = 0; i < value.length; i += 1) {
      seed = (seed * 31 + value.charCodeAt(i)) % 999983;
    }

    const isFinder = (r, c) =>
      (r < 3 && c < 3) || (r < 3 && c >= dim - 3) || (r >= dim - 3 && c < 3);

    const cells = [];
    for (let r = 0; r < dim; r += 1) {
      for (let c = 0; c < dim; c += 1) {
        if (isFinder(r, c)) continue;
        // Leave 1-cell margin around finder patterns
        if (
          (r === 3 && c <= 3) ||
          (c === 3 && r <= 3) ||
          (r === 3 && c >= dim - 4) ||
          (c === dim - 4 && r <= 3) ||
          (r === dim - 4 && c <= 3) ||
          (c === 3 && r >= dim - 4)
        ) {
          continue;
        }
        const hash = (seed + r * 37 + c * 73 + r * c * 13) % 19;
        if (hash < 8) {
          let color = "#0A214A";
          if (hash === 2) color = "#1D56E8";
          if (hash === 6) color = "#16A34A";
          cells.push({ r, c, color });
        }
      }
    }
    return { dim, cells };
  }, [value]);

  const cellSize = 10;
  const padding = 10;
  const total = grid.dim * cellSize + padding * 2;

  const renderFinder = (x, y) => (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width="30" height="30" rx="3" fill="none" stroke="#0A214A" strokeWidth="4" />
      <rect x="8" y="8" width="14" height="14" rx="1.5" fill="#0A214A" />
    </g>
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${total} ${total}`}
      role="img"
      aria-label={`QR Code untuk ${value}`}
      style={{ background: "#ffffff", borderRadius: "10px", display: "block" }}
    >
      <rect x="0" y="0" width={total} height={total} rx="10" fill="#ffffff" />
      {renderFinder(padding, padding)}
      {renderFinder(total - padding - 30, padding)}
      {renderFinder(padding, total - padding - 30)}
      {grid.cells.map((cell) => (
        <rect
          key={`${cell.r}-${cell.c}`}
          x={padding + cell.c * cellSize}
          y={padding + cell.r * cellSize}
          width={cellSize - 1}
          height={cellSize - 1}
          rx="1.5"
          fill={cell.color}
        />
      ))}
    </svg>
  );
}
