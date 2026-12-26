import type { ReactNode } from 'react';

/** Isometric projection: x runs to the lower right, y to the lower left, z is height. One unit is one metre. */
const U = 26;
const at = (x: number, y: number, z = 0) => `${((x - y) * 0.866 * U).toFixed(1)},${((x + y) * 0.5 * U - z * U).toFixed(1)}`;
const quad = (...points: [number, number, number][]) => points.map((p) => at(...p)).join(' ');

type Span = [from: number, to: number];
type Tone = [top: string, left: string, right: string];
type BoxProps = { x: Span; y: Span; z: Span; tone?: Tone };

const CONCRETE: Tone = ['#8b8984', '#5f5d59', '#45433f'];
const PLASTER: Tone = ['#f1ede4', '#d9d3c6', '#a9a294'];
const TIMBER: Tone = ['#a8703c', '#8f5b2e', '#6b421f'];

/** The three faces of a box that this view can see. */
function Box({ x: [x0, x1], y: [y0, y1], z: [z0, z1], tone = CONCRETE }: BoxProps) {
  return (
    <>
      <polygon points={quad([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1])} fill={tone[1]} />
      <polygon points={quad([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])} fill={tone[2]} />
      <polygon points={quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])} fill={tone[0]} />
    </>
  );
}

/** A pane on the face that looks to the lower left (y is fixed) or to the lower right (x is fixed). */
const paneY = (y: number, [x0, x1]: Span, [z0, z1]: Span) => quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
const paneX = (x: number, [y0, y1]: Span, [z0, z1]: Span) => quad([x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]);

const wire = ({ x: [x0, x1], y: [y0, y1], z: [z0, z1] }: BoxProps) =>
  `M${at(x0, y1, z0)}L${at(x1, y1, z0)}L${at(x1, y0, z0)}L${at(x1, y0, z1)}L${at(x0, y0, z1)}L${at(x0, y1, z1)}Z` +
  `M${at(x1, y1, z0)}L${at(x1, y1, z1)}M${at(x0, y1, z1)}L${at(x1, y1, z1)}L${at(x1, y0, z1)}`;

const LOWER: BoxProps = { x: [2, 9], y: [2, 7], z: [0.3, 3.1] };
const UPPER: BoxProps = { x: [3, 10.5], y: [2, 6], z: [3.4, 6.2] };

const column = (x: number, y: number, z: Span) => <Box key={`${x}-${y}`} x={[x, x + 0.35]} y={[y, y + 0.35]} z={z} />;

function Tree({ x, y, size }: { x: number; y: number; size: number }) {
  const [cx, cy] = at(x, y, size).split(',').map(Number);
  return (
    <>
      <path d={`M${at(x, y)}L${at(x, y, size)}`} stroke="#6b4a2b" strokeWidth="3" />
      <circle cx={cx} cy={cy} r={size * 11} fill="#2f4a34" />
      <circle cx={cx - size * 3} cy={cy - size * 3} r={size * 7} fill="#41664a" />
    </>
  );
}

/**
 * The house of the workflow section at one of its seven stages: plot, drawing, budget, contract, structure,
 * finished building, garden. Everything is in the markup from the start; a stage only shows or hides layers.
 */
export function BuildScene({ stage, budgetLabels }: { stage: number; budgetLabels: string[] }) {
  const layer = (from: number, until: number, children: ReactNode, delay = 0) => {
    const on = stage >= from && stage <= until;
    return (
      <g className="build-layer" data-on={on} style={{ transitionDelay: on ? `${delay}ms` : '0ms' }}>
        {children}
      </g>
    );
  };

  const tags: [number, number, number][] = [
    [9, 7, 0.3],
    [10.5, 4, 4.8],
    [6, 2, 6.5],
    [3, 6, 4.8],
  ];

  return (
    <svg viewBox="-270 -235 560 555" aria-hidden="true" className="h-full w-full">
      <defs>
        <radialGradient id="build-glow">
          <stop offset="0" stopColor="#f59e0b" stopOpacity="0.38" />
          <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
      </defs>

      {layer(6, 7, <ellipse cx="20" cy="150" rx="265" ry="165" fill="url(#build-glow)" />, 500)}

      {/* Plot */}
      <polygon points={quad([0, 0, 0], [12, 0, 0], [12, 10, 0], [0, 10, 0])} fill="#0d0d0c" stroke="#3a3936" />
      <path
        d={[...Array(11)].map((_, i) => `M${at(i + 1, 0)}L${at(i + 1, 10)}`).join('') + [...Array(9)].map((_, i) => `M${at(0, i + 1)}L${at(12, i + 1)}`).join('')}
        stroke="#fff"
        strokeOpacity="0.07"
      />

      {/* 1: survey */}
      {layer(
        1,
        3,
        <>
          <path
            d={`M${at(0, 10.8)}L${at(12, 10.8)}M${at(12.8, 0)}L${at(12.8, 10)}M${at(0, 10.4)}L${at(0, 11.2)}M${at(12, 10.4)}L${at(12, 11.2)}M${at(12.4, 0)}L${at(13.2, 0)}M${at(12.4, 10)}L${at(13.2, 10)}`}
            stroke="#fbbf24"
            strokeWidth="1.5"
          />
          <polygon points={quad([0, 0, 0], [12, 0, 0], [12, 10, 0], [0, 10, 0])} fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="7 6" />
          {[[0, 0], [12, 0], [12, 10], [0, 10]].map(([x, y]) => (
            <path key={`${x}${y}`} d={`M${at(x, y)}L${at(x, y, 1.1)}`} stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
          ))}
        </>,
      )}

      {/* 7: garden and pool, behind and beside the house */}
      {layer(
        7,
        7,
        <>
          <polygon points={quad([0, 0, 0], [12, 0, 0], [12, 10, 0], [0, 10, 0])} fill="#1c2a1f" />
          <polygon points={quad([1.6, 7.9, 0], [8, 7.9, 0], [8, 9.6, 0], [1.6, 9.6, 0])} fill="#c9c3b6" />
          <polygon points={quad([1.9, 8.1, 0], [7.7, 8.1, 0], [7.7, 9.4, 0], [1.9, 9.4, 0])} fill="#1f6f78" />
          <polygon points={quad([1.9, 8.1, 0], [7.7, 8.1, 0], [7.7, 8.5, 0], [1.9, 8.5, 0])} fill="#f7b84a" opacity="0.4" />
          <Tree x={1} y={1.2} size={2.6} />
          <Tree x={11.2} y={0.9} size={2.2} />
        </>,
      )}

      {/* 5: crane, behind the house */}
      {layer(
        5,
        5,
        <>
          <path d={`M${at(0.7, 0.7)}L${at(0.7, 0.7, 9)}M${at(-1.5, 0.7, 8.2)}L${at(9.5, 0.7, 8.2)}M${at(0.7, 0.7, 9)}L${at(9.5, 0.7, 8.2)}M${at(0.7, 0.7, 9)}L${at(-1.5, 0.7, 8.2)}`} stroke="#fbbf24" strokeWidth="2.5" strokeLinejoin="round" />
          <path d={`M${at(7, 0.7, 8.2)}L${at(7, 0.7, 7)}`} stroke="#fbbf24" strokeWidth="1.2" />
        </>,
        750,
      )}

      {/* 4: foundation */}
      {layer(4, 7, <Box x={[1.5, 9.5]} y={[1.5, 7.5]} z={[0, 0.3]} />)}

      {/* 5: structure, bottom to top */}
      {layer(5, 7, [2.3, 5.4, 8.4].flatMap((x) => [column(x, 2.3, [0.3, 3.1]), column(x, 6.4, [0.3, 3.1])]), 100)}

      {/* 6: ground floor walls */}
      {layer(
        6,
        7,
        <>
          <Box {...LOWER} tone={PLASTER} />
          <polygon points={paneY(7, [2.5, 6.2], [0.3, 2.8])} fill="#fbbf24" />
          <path d={`M${at(3.75, 7, 0.3)}L${at(3.75, 7, 2.8)}M${at(5, 7, 0.3)}L${at(5, 7, 2.8)}`} stroke="#3b2a12" strokeWidth="2" />
          <polygon points={paneY(7, [7.1, 8.2], [0.3, 2.7])} fill="#6b421f" />
          <polygon points={paneX(9, [3, 6], [1.1, 2.7])} fill="#d98d14" />
        </>,
        150,
      )}

      {layer(5, 7, <Box x={[2, 10.5]} y={[2, 7]} z={[3.1, 3.4]} />, 300)}
      {layer(5, 7, [3.3, 6.6, 9.9].flatMap((x) => [column(x, 2.3, [3.4, 6.2]), column(x, 5.4, [3.4, 6.2])]), 450)}

      {/* 6: upper floor, timber screen and window */}
      {layer(
        6,
        7,
        <>
          <Box {...UPPER} tone={TIMBER} />
          <path
            d={[...Array(24)].map((_, i) => `M${at(3.3 + i * 0.3, 6, 3.4)}L${at(3.3 + i * 0.3, 6, 6.2)}`).join('')}
            stroke="#4b2d14"
            strokeWidth="1.2"
          />
          <polygon points={paneY(6, [6.9, 9.9], [3.9, 5.8])} fill="#fcd34d" />
          <path d={`M${at(8.4, 6, 3.9)}L${at(8.4, 6, 5.8)}`} stroke="#3b2a12" strokeWidth="2" />
          <polygon points={paneX(10.5, [2.7, 5.3], [3.9, 5.8])} fill="#e09a1f" />
          <g fill="#fff" fillOpacity="0.14" stroke="#fff" strokeOpacity="0.55">
            <polygon points={paneY(7, [2, 10.5], [3.4, 4.2])} />
            <polygon points={paneX(10.5, [6, 7], [3.4, 4.2])} />
          </g>
        </>,
        350,
      )}

      {layer(5, 7, <Box x={[2.6, 10.9]} y={[1.6, 6.4]} z={[6.2, 6.5]} />, 600)}

      {/* 5: scaffold */}
      {layer(
        5,
        5,
        <>
          <path
            d={
              [0, 1, 2, 3, 4, 5, 6].map((i) => `M${at(2 + i * 1.4, 7.8)}L${at(2 + i * 1.4, 7.8, 6)}`).join('') +
              [1.5, 3, 4.5, 6].map((z) => `M${at(2, 7.8, z)}L${at(10.4, 7.8, z)}`).join('')
            }
            stroke="#d6d3d1"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        </>,
        750,
      )}

      {/* 2: working drawing, until the structure stands */}
      <path className="build-wire" data-on={stage >= 2 && stage <= 4} pathLength={1} d={wire(LOWER)} />
      <path className="build-wire" data-on={stage >= 2 && stage <= 4} pathLength={1} d={wire(UPPER)} style={{ transitionDelay: '250ms' }} />

      {/* 3: what the budget covers */}
      {layer(
        3,
        3,
        tags.map((point, i) => {
          const [x, y] = at(...point).split(',').map(Number);
          const side = i % 3 === 0 ? 1 : i === 1 ? 1 : -1;
          const [tx, ty] = [x + side * (i === 2 ? 10 : 34), y - (i === 2 ? 62 : 26)];
          const label = budgetLabels[i];
          const width = label.length * 8.4 + 22;
          const left = i === 3 ? tx - width : tx;
          return (
            <g key={label}>
              <circle cx={x} cy={y} r="4" fill="#fbbf24" />
              <path d={`M${x},${y}L${tx},${ty}`} stroke="#fbbf24" />
              <rect x={left} y={ty - 13} width={width} height="26" fill="#0b0b0b" stroke="#fbbf24" />
              <text x={left + width / 2} y={ty + 5} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">
                {label}
              </text>
            </g>
          );
        }),
        200,
      )}

      {/* 4: signed */}
      {layer(
        4,
        4,
        <g transform="translate(150 -110) rotate(-10)" fill="none" stroke="#fbbf24">
          <rect x="-58" y="-29" width="116" height="58" strokeWidth="3" />
          <rect x="-52" y="-23" width="104" height="46" />
          <text textAnchor="middle" y="12" fill="#fbbf24" stroke="none" fontSize="34" fontWeight="800" letterSpacing="4">
            SPK
          </text>
        </g>,
        450,
      )}

      {layer(7, 7, <Tree x={11.1} y={8.6} size={2.4} />, 200)}
    </svg>
  );
}
