import React, { useState } from "react";

const TONE_COLOR = {
  light: "#DCE7FA",
  blue: "#1D56E8",
  navy: "#0A214A",
  green: "#16A34A",
};

export default function OccupancyBarChart({ data }) {
  const [hovered, setHovered] = useState(null);

  const width = 560;
  const height = 210;
  const padLeft = 36;
  const padRight = 14;
  const padTop = 18;
  const padBottom = 30;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const barWidth = 28;
  const step = chartW / data.length;

  return (
    <div className="chart-wrapper" style={{ position: "relative" }}>
      <svg viewBox={`0 0 ${width} ${height}`} className="chart-svg" role="img" aria-label="Grafik okupansi parkir harian">
        {[25, 50, 75, 100].map((tick) => {
          const y = padTop + chartH - (tick / 100) * chartH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#e2e8f0"
                strokeDasharray="4 4"
              />
              <text
                x={padLeft - 6}
                y={y + 3}
                textAnchor="end"
                fill="#94a3b8"
                fontSize="9.5"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        {data.map((item, idx) => {
          const barH = Math.max(8, (item.value / 100) * chartH);
          const x = padLeft + idx * step + (step - barWidth) / 2;
          const y = padTop + chartH - barH;
          const fill = TONE_COLOR[item.tone] || TONE_COLOR.blue;

          return (
            <g
              key={item.hour}
              onMouseEnter={() => setHovered(item)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: "pointer" }}
            >
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barH}
                rx="6"
                fill={fill}
                opacity={hovered && hovered.hour !== item.hour ? 0.78 : 1}
              />
              <text
                x={x + barWidth / 2}
                y={height - 10}
                textAnchor="middle"
                fill="#64748b"
                fontSize="9.5"
              >
                {item.hour}
              </text>
            </g>
          );
        })}
      </svg>

      {hovered && (
        <div
          style={{
            position: "absolute",
            top: "6px",
            right: "10px",
            background: "#0a214a",
            color: "#ffffff",
            fontSize: "0.72rem",
            fontWeight: 600,
            padding: "4px 10px",
            borderRadius: "6px",
          }}
        >
          Pukul {hovered.hour} WIB: Okupansi {hovered.value}%
        </div>
      )}
    </div>
  );
}
