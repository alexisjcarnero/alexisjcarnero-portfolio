import { PencilCircle } from '../components/newspaper/PencilCircle'
import { Link } from 'react-router'
import { Blinds } from '../components/noir/Blinds'
import { ArticleCard } from '../components/newspaper/ArticleCard'
import { Byline } from '../components/newspaper/Byline'
import { Columns } from '../components/newspaper/Columns'
import { CoverStory } from '../components/newspaper/CoverStory'
import { Rule } from '../components/newspaper/Rule'
import { getContent } from '../content'

export default function Home() {
  const { home } = getContent()

  return (
    <>
      <Blinds />
      <div className="cover-layout grid gap-4">
        <CoverStory
          kicker={home.kicker}
          title={home.title}
          alt={home.photoAlt}
          banner={home.banner}
        />
        <aside className="space-y-3 border-rule md:border-l md:pl-4">
          <h2 className="border-y-4 border-double border-rule text-center font-headline text-2xl font-bold uppercase">
            {home.profileTitle}
          </h2>
          {/* Si la foto queda angosta, el texto se reparte en dos columnas. */}
          <div className="columns-[16rem] gap-4 space-y-3">
            {home.profile.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="flex flex-wrap gap-x-6">
              <Link className="font-typewriter text-sm underline" to="/sobre-mi">
                {home.aboutLink}
                <PencilCircle />
              </Link>
              <a
                className="font-typewriter text-sm underline"
                href={home.cv.href}
                download={home.cv.download}
              >
                {home.cv.label}
                <PencilCircle />
              </a>
            </p>
          </div>
        </aside>
      </div>
      <Byline author={home.author} detail={home.authorDetail} />
      <Columns count={2}>
        {home.notes.map((note) => (
          <ArticleCard key={note.title} {...note} />
        ))}
      </Columns>
      <Rule variant="double" />
    </>
  )
}
