import { ArticleCard } from '../components/newspaper/ArticleCard'
import { Byline } from '../components/newspaper/Byline'
import { CaseFile } from '../components/newspaper/CaseFile'
import { Classified } from '../components/newspaper/Classified'
import { Columns } from '../components/newspaper/Columns'
import { DropCap } from '../components/newspaper/DropCap'
import { HalftonePhoto } from '../components/newspaper/HalftonePhoto'
import { Headline } from '../components/newspaper/Headline'
import { Masthead } from '../components/newspaper/Masthead'
import { PageCorner } from '../components/newspaper/PageCorner'
import { Rule } from '../components/newspaper/Rule'

// Muestrario de componentes, solo en desarrollo. Los textos son de muestra.
const text =
  'Texto de muestra para comprobar la composición en columnas, el interlineado y la medida de cada línea en distintos anchos de pantalla.'

export default function Showcase() {
  return (
    <div className="paper paper-texture mx-auto max-w-[1100px] bg-paper">
      <Masthead page="home" />
      <main className="pt-6">
        <Headline title="Titular de muestra a toda página" deck="Bajada de muestra del titular." />
        <Byline author="Firma de muestra" detail="Sección de muestra" />
        <Columns>
          <div>
            <DropCap>{`${text} ${text}`}</DropCap>
          </div>
          <HalftonePhoto
            alt="Retrato de Alexis Carnero"
            caption="Pie de foto de muestra"
          />
          <div>
            <p>{text}</p>
          </div>
        </Columns>
        <Rule variant="double" />
        <Columns>
          {[1, 2, 3].map((number) => (
            <ArticleCard
              key={number}
              title={`Nota de muestra ${number}`}
              summary={text}
              link={{ to: '/sobre-mi', label: 'Enlace de muestra' }}
            />
          ))}
        </Columns>
        <Rule variant="heavy" />
        <Headline level={2} title="Expedientes" />
        <div className="h-3" />
        <Columns count={2} rules={false}>
          <CaseFile
            study={{
              title: 'Expediente completo de muestra',
              problem: text,
              solution: text,
              technologies: ['Tecnología A', 'Tecnología B'],
              links: [{ label: 'Enlace de muestra', href: 'https://example.com' }],
            }}
          />
          <CaseFile study={{ title: 'Expediente con datos pendientes', solution: text }} />
        </Columns>
        <Rule />
        <Columns rules={false}>
          {['Grupo A', 'Grupo B', 'Grupo C'].map((title) => (
            <Classified key={title} group={{ title, items: ['Ítem uno', 'Ítem dos', 'Ítem tres'] }} />
          ))}
        </Columns>
      </main>
      <div className="mt-6 flex justify-between">
        <PageCorner side="previous" to="/" />
        <PageCorner side="next" to="/sobre-mi" />
      </div>
    </div>
  )
}
