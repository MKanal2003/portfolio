import { Award } from 'lucide-react'
import { IconTile, Section } from '@/components/section'
import { CERTIFICATIONS } from '@/data/certifications'

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="tone-cycle grid gap-2 md:grid-cols-3">
        {CERTIFICATIONS.map((cert) => (
          <li key={cert.title} className="flex flex-col gap-4 p-6">
            <IconTile icon={Award} />
            <div>
              <h3 className="text-xl leading-snug font-semibold">{cert.title}</h3>
              <p className="mt-1 font-medium text-primary">{cert.code}</p>
              <p className="mt-2 text-muted-foreground">{cert.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
