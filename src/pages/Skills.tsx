import { Classified } from '../components/newspaper/Classified'
import { Columns } from '../components/newspaper/Columns'
import { Headline } from '../components/newspaper/Headline'
import { Rule } from '../components/newspaper/Rule'
import { getContent } from '../content'

export default function Skills() {
  const { skills, titles } = getContent()

  return (
    <>
      <Headline kicker={titles.skills} title={skills.title} deck={skills.intro} />
      <Rule variant="double" />
      <Columns rules={false}>
        {skills.groups.map((group) => (
          <Classified key={group.title} group={group} />
        ))}
      </Columns>
    </>
  )
}
