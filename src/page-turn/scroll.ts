/**
 * Desplaza solo la hoja hasta un elemento. No usa scrollIntoView, que puede
 * mover contenedores externos, ni rectángulos, que el giro 3D deforma.
 * Deja libre el índice, que queda fijo arriba.
 */
export function scrollSheetTo(front: HTMLElement, target: HTMLElement) {
  let top = 0
  let node: HTMLElement | null = target
  while (node && node !== front) {
    top += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  front.scrollTop = top - (front.querySelector<HTMLElement>('.index-bar')?.offsetHeight ?? 0)
}

/** Posición en que se dejó cada entrada del historial, para recuperarla con Atrás y Adelante. */
export const scrollPositions = new Map<string, number>()
