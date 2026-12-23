import type { ReactNode } from 'react'

/** Párrafo con letra capital. Se hace con CSS: el texto se lee entero. */
export function DropCap({ children }: { children: ReactNode }) {
  return <p className="drop-cap">{children}</p>
}
