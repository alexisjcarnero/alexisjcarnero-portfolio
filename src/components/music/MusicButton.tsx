import { useSyncExternalStore } from 'react'
import { getContent } from '../../content'
import { isPlaying, subscribe, toggle } from './player'

export function MusicButton() {
  const { ui } = getContent()
  const playing = useSyncExternalStore(subscribe, isPlaying)
  const label = playing ? ui.musicStop : ui.musicPlay

  return (
    <button
      type="button"
      className={playing ? 'music-button music-button--playing' : 'music-button'}
      aria-label={label}
      onClick={toggle}
    >
      {/* Dibujada: el carácter ♪ cambia mucho de un teléfono a otro. */}
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M9 4l11-2v13.500a3.500 3 0 1 1-2-2.700V6.400L11 7.700v10.800a3.500 3 0 1 1-2-2.700z" />
      </svg>
      {/* El cartel solo aparece con mouse o teclado; para el lector ya está el aria-label. */}
      <span className="music-button__hint" aria-hidden="true">
        {label}
      </span>
    </button>
  )
}
