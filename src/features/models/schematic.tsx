import type { EngineeringSystem } from "./systems";

/**
 * The lightweight alternative to the 3D model: a numbered flow drawing made of
 * a few SVG shapes. Shown while the model loads, on low-powered devices, when
 * data saving is on, and wherever 3D graphics are unavailable.
 */
export function Schematic({ system, active }: { system: EngineeringSystem; active: string | null }) {
  const count = system.parts.length;
  const columns = count > 4 ? Math.ceil(count / 2) : count;
  const rows = Math.ceil(count / columns);
  const width = 640;
  const height = rows === 1 ? 300 : 400;
  const position = (index: number) => {
    const row = Math.floor(index / columns);
    const column = row % 2 === 0 ? index % columns : columns - 1 - (index % columns);
    return { x: (width / columns) * (column + 0.5), y: (height / rows) * (row + 0.5) - 14 };
  };
  const points = system.parts.map((_, index) => position(index));

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 size-full p-4" aria-hidden>
      <polyline
        points={points.map((p) => `${p.x},${p.y}`).join(" ")}
        fill="none"
        className="stroke-wave-light"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {system.parts.map((part, index) => {
        const { x, y } = points[index];
        const on = part.id === active;
        const words = part.name.split(" ");
        const lines = words.length > 2 ? [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")] : [part.name];
        return (
          <g key={part.id}>
            <circle cx={x} cy={y} r="30" className={on ? "fill-lime stroke-navy" : "fill-navy stroke-surface"} strokeWidth="4" />
            <text x={x} y={y + 9} textAnchor="middle" className={`font-heading text-[26px] font-bold ${on ? "fill-navy" : "fill-surface"}`}>
              {index + 1}
            </text>
            {lines.map((line, i) => (
              <text key={line} x={x} y={y + 56 + i * 18} textAnchor="middle" className="fill-navy text-[15px] font-bold">
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}
