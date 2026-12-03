import React, { useState } from "react";

export default function TrafficCompareChart({ data }) {
  const [hovered, setHovered] = useState(null);

  const width = 410;
  const height = 210;
  const padLeft = 36;
  const padRight = 12;
  const padTop = 18;
  const padBottom = 30;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const maxVal = 2100;
  const minBase = 700;
  const step = chartW / data.length;
  const singleBarW = 16;

  const yTicks = [
    { val: 1000, label: "1k" },
    { val: 1500, label: "1.5k" },
    { val: 2000, label: "2k" },
  ];

  const getBarHeight = (val) => {
    const clamped = Math.max(minBase, val);
    return ((clamped - minBase) / (maxVal - minBase)) * chartH;
  };

  return (
    <div className="chart-wrapper" style={{ position: "relative" }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="chart-svg"
        role="img"
        aria-label="Grafik perbandingan kendaraan masuk dan keluar"
      >
        {yTicks.map((tick) => {
          const y = padTop + chartH - getBarHeight(tick.val);
          return (
            <g key={tick.label}>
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
                {tick.label}
              </text>
            </g>
          );
        })}

        {data.map((item, idx) => {
          const groupCenter = padLeft + idx * step + step / 2;
          const hMasuk = getBarHeight(item.masuk);
          const hKeluar = getBarHeight(item.keluar);

          return (
            <g
              key={item.day}
              onMouseEnter={() => setHovered(item)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: "pointer" }}
            >
              <rect
                x={groupCenter - singleBarW - 2}
                y={padTop + chartH - hMasuk}
                width={singleBarW}
                height={hMasuk}
                rx="4"
                fill="#1D56E8"
              />
              <rect
                x={groupCenter + 2}
                y={padTop + chartH - hKeluar}
                width={singleBarW}
                height={hKeluar}
                rx="4"
                fill="#16A34A"
              />
              <text
                x={groupCenter}
                y={height - 10}
                textAnchor="middle"
                fill="#64748b"
                fontSize="9.5"
              >
                {item.day}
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
          {hovered.day}: Masuk {hovered.masuk.toLocaleString("id-ID")} • Keluar{" "}
          {hovered.keluar.toLocaleString("id-ID")}
        </div>
      )}
    </div>
  );
}
