/**
 * Desplaza solo la hoja hasta un elemento. No usa scrollIntoView, que puede
 * mover contenedores externos, ni rectángulos, que el giro 3D deforma.
 */
export function scrollSheetTo(front: HTMLElement, target: HTMLElement) {
  let top = 0
  let node: HTMLElement | null = target
  while (node && node !== front) {
    top += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  front.scrollTop = top
}
