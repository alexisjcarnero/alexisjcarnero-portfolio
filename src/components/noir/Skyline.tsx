const BASE = 700

/** Edificios de los años 30: [x, ancho, alto, escalonado]. */
const buildings: [number, number, number, boolean][] = [
  [0, 70, 250, false],
  [62, 58, 390, true],
  [114, 80, 200, false],
  [186, 66, 460, true],
  [246, 52, 300, false],
  [292, 74, 360, true],
  [360, 60, 230, false],
]

/** Ventanas encendidas, siempre las mismas. */
function windows(x: number, width: number, height: number) {
  const lit: { x: number; y: number }[] = []
  for (let row = 0; row < Math.floor(height / 26) - 1; row++) {
    for (let column = 0; column < Math.floor((width - 12) / 16); column++) {
      if ((x + row * 7 + column * 13) % 11 === 0) {
        lit.push({ x: x + 10 + column * 16, y: BASE - height + 18 + row * 26 })
      }
    }
  }
  return lit
}

export function Skyline({ align }: { align: 'xMin' | 'xMax' }) {
  return (
    <svg className="skyline" viewBox={`0 0 420 ${BASE}`} preserveAspectRatio={`${align}YMax slice`}>
      {buildings.map(([x, width, height, stepped]) => (
        <g key={x}>
          <rect x={x} y={BASE - height} width={width} height={height} fill="#1b1b1b" />
          {stepped && (
            <>
              <rect x={x + width * 0.18} y={BASE - height - 28} width={width * 0.64} height={28} fill="#1b1b1b" />
              <rect x={x + width * 0.34} y={BASE - height - 50} width={width * 0.32} height={22} fill="#1b1b1b" />
              <rect x={x + width / 2 - 1.5} y={BASE - height - 86} width={3} height={36} fill="#1b1b1b" />
            </>
          )}
          {windows(x, width, height).map((point) => (
            <rect key={`${point.x}-${point.y}`} x={point.x} y={point.y} width={5} height={9} fill="#6e6e6e" />
          ))}
        </g>
      ))}
    </svg>
  )
}
