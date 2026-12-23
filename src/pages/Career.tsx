import { PencilCircle } from '../components/newspaper/PencilCircle'
import { Link } from 'react-router'
import { CaseFile } from '../components/newspaper/CaseFile'
import { Columns } from '../components/newspaper/Columns'
import { Headline } from '../components/newspaper/Headline'
import { JobArticle } from '../components/newspaper/JobArticle'
import { Rule } from '../components/newspaper/Rule'
import { getContent } from '../content'

export default function Career() {
  const { career, titles } = getContent()

  return (
    <>
      <Headline title={titles.career} />
      <p className="mt-2 text-center">
        <Link className="font-typewriter text-sm underline" to="#proyectos">
          {career.projectsLink}
          <PencilCircle />
        </Link>
      </p>
      <Rule variant="double" />
      <section className="space-y-4">
        <Headline level={2} title={career.jobsTitle} />
        <Columns>
          {career.jobs.map((job) => (
            <JobArticle key={job.company} job={job} />
          ))}
        </Columns>
      </section>
      <Rule variant="heavy" />
      <section className="space-y-4">
        <Headline level={2} title={career.studiesTitle} />
        <Columns count={2}>
          {career.studies.map((study) => (
            <article key={study.title}>
              <h3 className="font-headline text-xl leading-tight font-bold">{study.title}</h3>
              <p className="italic">{study.institution}</p>
              <p className="border-y border-rule font-typewriter text-sm">{study.period}</p>
              {study.note && <p className="mt-2">{study.note}</p>}
            </article>
          ))}
        </Columns>
      </section>
      <Rule variant="heavy" />
      <section id="proyectos" className="space-y-4">
        <Headline level={2} title={career.projectsTitle} />
        <Columns count={2} rules={false}>
          {career.cases.map((study) => (
            <CaseFile key={study.title} study={study} />
          ))}
        </Columns>
      </section>
      <Rule />
      <div className="mx-auto max-w-[65ch]">
        <JobArticle job={career.brief} />
      </div>
    </>
  )
}
