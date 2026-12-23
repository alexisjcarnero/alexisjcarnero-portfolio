import { PencilCircle } from '../components/newspaper/PencilCircle'
import { Link } from 'react-router'
import { Headline } from '../components/newspaper/Headline'
import { getContent } from '../content'

export default function NotFound() {
  const { ui } = getContent()

  return (
    <>
      <Headline title={ui.notFoundTitle} deck={ui.notFoundText} />
      <p className="mt-4 text-center">
        <Link className="underline" to="/">
          {ui.backHome}
          <PencilCircle />
        </Link>
      </p>
    </>
  )
}
