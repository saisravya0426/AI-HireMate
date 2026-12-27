import React, { useState } from 'react';

export default function RadarChart({
  data = {},
  benchmark = {
    problem_solving: 75,
    programming: 75,
    technical_knowledge: 70,
    communication: 72,
    reasoning: 74,
    behavioral_skills: 75
  },
  size = 360
}) {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const skills = [
    { key: 'problem_solving', label: 'Problem Solving' },
    { key: 'programming', label: 'Programming' },
    { key: 'technical_knowledge', label: 'Technical Knowledge' },
    { key: 'communication', label: 'Communication' },
    { key: 'reasoning', label: 'Reasoning' },
    { key: 'behavioral_skills', label: 'Behavioral Skills' }
  ];

  const total = skills.length;
  const center = size / 2;
  const radius = (size / 2) - 52; // leave margin for text labels
  const angleStep = (Math.PI * 2) / total;

  // Helper to convert polar coordinates to Cartesian
  const getCoordinates = (index, valuePercent) => {
    // start from top (-PI / 2)
    const angle = (index * angleStep) - (Math.PI / 2);
    const r = (valuePercent / 100) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y, angle };
  };

  // Generate polygon points for candidate values
  const candidatePoints = skills.map((s, i) => {
    const val = data[s.key] !== undefined ? data[s.key] : 0;
    const { x, y } = getCoordinates(i, val);
    return `${x},${y}`;
  }).join(' ');

  // Generate benchmark points
  const benchmarkPoints = skills.map((s, i) => {
    const val = benchmark[s.key] !== undefined ? benchmark[s.key] : 72;
    const { x, y } = getCoordinates(i, val);
    return `${x},${y}`;
  }).join(' ');

  // Concentric levels: 20%, 40%, 60%, 80%, 100%
  const levels = [20, 40, 60, 80, 100];

  return (
    <div className="relative flex flex-col items-center select-none">
      <svg width={size} height={size} className="overflow-visible">
        {/* Background Radial Rings */}
        {levels.map((lvl) => {
          const points = skills.map((_, i) => {
            const { x, y } = getCoordinates(i, lvl);
            return `${x},${y}`;
          }).join(' ');

          return (
            <g key={`level-${lvl}`}>
              <polygon
                points={points}
                fill={lvl === 100 ? '#111827' : 'none'}
                stroke="#1F293D"
                strokeWidth="1"
                strokeDasharray={lvl < 100 ? '2,2' : 'none'}
              />
              <text
                x={center}
                y={center - ((lvl / 100) * radius) - 3}
                fill="#475569"
                fontSize="9"
                textAnchor="middle"
                className="font-mono"
              >
                {lvl}%
              </text>
            </g>
          );
        })}

        {/* Spokes */}
        {skills.map((_, i) => {
          const { x, y } = getCoordinates(i, 100);
          return (
            <line
              key={`spoke-${i}`}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="#1F293D"
              strokeWidth="1"
            />
          );
        })}

        {/* Benchmark Placement Threshold Polygon */}
        <polygon
          points={benchmarkPoints}
          fill="rgba(56, 189, 248, 0.05)"
          stroke="#38BDF8"
          strokeWidth="1.5"
          strokeDasharray="4,4"
        />

        {/* Candidate Evaluation Polygon */}
        <polygon
          points={candidatePoints}
          fill="rgba(99, 102, 241, 0.25)"
          stroke="#818CF8"
          strokeWidth="2.5"
          className="transition-all duration-500 ease-out"
        />

        {/* Data Points with interactive hover */}
        {skills.map((s, i) => {
          const val = data[s.key] !== undefined ? data[s.key] : 70;
          const { x, y } = getCoordinates(i, val);
          const isHovered = hoveredSkill === s.key;

          return (
            <g
              key={`point-${s.key}`}
              onMouseEnter={() => setHoveredSkill(s.key)}
              onMouseLeave={() => setHoveredSkill(null)}
              className="cursor-pointer"
            >
              <circle
                cx={x}
                cy={y}
                r={isHovered ? 6 : 4}
                fill="#818CF8"
                stroke="#0B0F19"
                strokeWidth="2"
                className="transition-all duration-200"
              />
              {isHovered && (
                <g>
                  <rect
                    x={x - 28}
                    y={y - 28}
                    width="56"
                    height="20"
                    rx="4"
                    fill="#1E293B"
                    stroke="#4F46E5"
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={y - 14}
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="600"
                    textAnchor="middle"
                    className="font-mono"
                  >
                    {val}%
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Axis Labels */}
        {skills.map((s, i) => {
          const angle = (i * angleStep) - (Math.PI / 2);
          const labelDist = radius + 24;
          const x = center + labelDist * Math.cos(angle);
          const y = center + labelDist * Math.sin(angle);
          const val = data[s.key] !== undefined ? data[s.key] : 70;
          const isHovered = hoveredSkill === s.key;

          // Adjust text anchoring based on position
          let anchor = 'middle';
          if (Math.cos(angle) > 0.3) anchor = 'start';
          if (Math.cos(angle) < -0.3) anchor = 'end';

          return (
            <text
              key={`label-${s.key}`}
              x={x}
              y={y + 4}
              textAnchor={anchor}
              className={`text-xs font-medium cursor-pointer transition-colors ${
                isHovered ? 'fill-indigo-300 font-bold' : 'fill-slate-300'
              }`}
              onMouseEnter={() => setHoveredSkill(s.key)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              {s.label} <tspan fill="#818CF8" className="font-mono text-[10px]">({val}%)</tspan>
            </text>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex items-center gap-6 mt-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-indigo-500/40 border border-indigo-400"></span>
          <span className="text-slate-300">Candidate Performance</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-0.5 border-t-2 border-dashed border-sky-400"></span>
          <span className="text-slate-400">Target Benchmark (72%)</span>
        </div>
      </div>
    </div>
  );
}
