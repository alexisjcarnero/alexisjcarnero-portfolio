export function Byline({ author, detail }: { author: string; detail?: string }) {
  return (
    <p className="my-3 border-y border-rule py-1 text-center font-typewriter text-sm">
      {author}
      {detail && ` — ${detail}`}
    </p>
  )
}
