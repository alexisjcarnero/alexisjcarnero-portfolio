import { PencilCircle } from './PencilCircle'
import { Link } from 'react-router'
import type { Job } from '../../content/types'
import { LinkList } from './LinkList'

export function JobArticle({ job }: { job: Job }) {
  return (
    <article>
      <h3 className="font-headline text-xl leading-tight font-bold">{job.role}</h3>
      <p className="italic">{job.company}</p>
      <p className="border-y border-rule font-typewriter text-sm">{job.period}</p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {job.tasks.map((task) => (
          <li key={task}>{task}</li>
        ))}
      </ul>
      {job.more && (
        <p className="mt-3">
          <Link className="underline" to={job.more.to}>
            {job.more.label}
            <PencilCircle />
          </Link>
        </p>
      )}
      {job.links && <LinkList links={job.links} className="mt-3 flex flex-wrap gap-x-4" />}
    </article>
  )
}
