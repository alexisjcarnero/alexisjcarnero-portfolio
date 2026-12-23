interface HeadlineProps {
  title: string
  /** Volanta: la sección, encima del titular. */
  kicker?: string
  /** Bajada del titular. */
  deck?: string
  level?: 1 | 2
}

export function Headline({ title, kicker, deck, level = 1 }: HeadlineProps) {
  const Heading = `h${level}` as const
  const size = level === 1 ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'

  return (
    <div className="headline mx-auto w-fit max-w-full text-center text-balance">
      {kicker && <p className="font-typewriter text-sm uppercase">{kicker}</p>}
      {/* El h1 recibe el foco al terminar el giro. */}
      <Heading
        tabIndex={level === 1 ? -1 : undefined}
        className={`font-headline leading-tight font-black wrap-break-word ${size}`}
      >
        {title}
      </Heading>
      {deck && <p className="mt-2 text-lg text-ink-soft italic md:text-xl">{deck}</p>}
    </div>
  )
}
