import { ContactForm } from '../components/contact/ContactForm'
import { Headline } from '../components/newspaper/Headline'
import { ProfileList } from '../components/newspaper/ProfileList'
import { Rule } from '../components/newspaper/Rule'
import { getContent } from '../content'
import { photos } from '../photos'

export default function Contact() {
  const { contact, titles } = getContent()

  return (
    <>
      <Headline kicker={titles.contact} title={contact.title} />
      <Rule variant="double" />
      <div className="mx-auto grid max-w-[900px] items-start gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {/* En una sola columna va debajo del texto: los enlaces se ven al llegar. */}
        <figure className="order-last md:order-none">
          <img
            className="block w-full border border-rule"
            {...photos.contact}
            alt={contact.photo.alt}
            decoding="async"
          />
          <figcaption className="mt-1 text-center text-sm italic">{contact.photo.caption}</figcaption>
        </figure>
        <div className="space-y-4 text-center">
          <p className="text-center">{contact.intro}</p>
          <div>
            <ProfileList title={contact.linksTitle} links={contact.links} />
          </div>
          <div>
            <h2 className="border-b border-rule font-typewriter uppercase">{contact.locationTitle}</h2>
            <p className="mt-2 text-center">{contact.location}</p>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-[460px]">
        <ContactForm />
      </div>
    </>
  )
}
