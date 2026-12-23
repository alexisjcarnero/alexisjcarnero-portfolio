import song from '../../assets/persecucion.mp3'

// Un solo reproductor, fuera de las páginas: la música sigue al pasar de página.
// Se crea recién al tocar el botón, así nadie descarga el audio sin pedirlo.
let audio: HTMLAudioElement | null = null
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

export function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const isPlaying = () => audio !== null && !audio.paused

export function toggle() {
  if (!audio) {
    audio = new Audio(song)
    audio.loop = true
    audio.volume = 0.5
    audio.addEventListener('play', notify)
    audio.addEventListener('pause', notify)
  }
  if (audio.paused) {
    // Si el navegador lo impide, el botón queda como estaba.
    audio.play().catch(() => {})
  } else {
    audio.pause()
  }
}
