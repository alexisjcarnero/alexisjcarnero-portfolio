// El trazo en una caja de 94 × 38: un punto de partida y cuatro curvas seguidas. Empieza
// arriba, va hacia la derecha y da la vuelta completa sin levantar el lápiz.
const START = [37, 6]
const CURVES = [
  [71, 1, 92, 5, 93, 17],
  [94, 29, 77, 35, 52, 36],
  [27, 37, 2, 33, 1, 20],
  [0, 7, 27, -1, 59, 3],
]

/** Se calcula a la medida del enlace: un dibujo estirado deformaría el trazo y su avance. */
export function circlePath(width: number, height: number): string {
  const scale = (points: number[]) =>
    points.map((value, i) => +((value * (i % 2 ? height / 38 : width / 94)).toFixed(1))).join(' ')
  return `M${scale(START)}${CURVES.map((curve) => `C${scale(curve)}`).join('')}`
}
