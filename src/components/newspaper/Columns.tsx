import type { ReactNode } from 'react'

interface ColumnsProps {
  count?: 2 | 3
  /** Filetes entre columnas. Se quitan cuando los elementos ya tienen recuadro. */
  rules?: boolean
  children: ReactNode
}

/** Una columna en móvil, dos en tablet y `count` en escritorio. */
export function Columns({ count = 3, rules = true, children }: ColumnsProps) {
  const desktop = count === 3 ? 'lg:grid-cols-3' : ''
  const separators = rules ? 'columns-rules' : ''

  return <div className={`grid gap-6 md:grid-cols-2 ${desktop} ${separators}`}>{children}</div>
}
