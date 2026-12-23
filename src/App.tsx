import { lazy, Suspense } from 'react'
import { useLocation } from 'react-router'
import { PageTurner } from './page-turn/PageTurner'

// En la compilación de producción el muestrario no existe.
const Showcase = import.meta.env.DEV ? lazy(() => import('./dev/Showcase')) : null

export default function App() {
  const { pathname } = useLocation()

  if (Showcase && pathname === '/_componentes') {
    return (
      <Suspense>
        <Showcase />
      </Suspense>
    )
  }

  return <PageTurner />
}
