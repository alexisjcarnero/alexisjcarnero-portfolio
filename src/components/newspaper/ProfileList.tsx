import type { Link } from '../../content/types'
import { LinkList } from './LinkList'

export function ProfileList({ title, links }: { title: string; links: Link[] }) {
  if (links.length === 0) return null

  return (
    <>
      <h2 className="border-b border-rule font-typewriter uppercase">{title}</h2>
      <LinkList links={links} className="mt-2" />
    </>
  )
}
