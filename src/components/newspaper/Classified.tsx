import type { SkillGroup } from '../../content/types'

/** Aviso clasificado: un grupo de habilidades, sin barras ni porcentajes. */
export function Classified({ group }: { group: SkillGroup }) {
  return (
    <section className="border border-rule p-3">
      <h2 className="border-b border-rule pb-1 text-center font-typewriter uppercase">
        {group.title}
      </h2>
      <ul className="mt-2 text-center">
        {group.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}
