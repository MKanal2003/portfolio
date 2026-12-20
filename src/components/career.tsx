import { ArrowUpRight, Award, GraduationCap } from 'lucide-react'
import { data } from '@/constants'
import { cn } from '@/lib/utils'
import { PageHeader } from './section'

function Line({ text }: { text: string }) {
  const at = text.indexOf(': ')
  if (at < 0 || at > 60) return <>{text}</>
  return (
    <>
      <strong className="font-semibold">{text.slice(0, at + 1)}</strong>
      {text.slice(at + 1)}
    </>
  )
}

function monogram(company: string) {
  const words = company.split(' ').filter((word) => /^\w/.test(word))
  return /^[A-Z0-9]+$/.test(words[0]!) ? words[0] : words.map((word) => word[0]).join('')
}

export function Career() {
  return (
    <>
      <PageHeader title="Experience in DevOps, Linux operations, and release automation">
        System Engineer at TCS (TCS BaNCS) since December 30, 2024 — focused on CI/CD pipelines,
        artifact management, middleware deployments, and Kafka/ZooKeeper/Kafdrop operations.
      </PageHeader>

      <ol className="mt-8 space-y-3">
        {data.career.flatMap((entry) =>
          entry.jobs.map((job) => {
            const current = job.end === 'Present'
            const isDegree = /^(MCA|BCA)\b/.test(job.title)
            return (
              <li
                key={`${entry.company}-${job.title}-${job.start}`}
                className="group relative sm:pl-24"
              >
                <span
                  aria-hidden
                  className="absolute top-20 -bottom-8 left-[2.1875rem] hidden w-0.5 bg-border group-last:hidden sm:block"
                />
                <span
                  aria-hidden
                  className={cn(
                    'shape-cookie absolute top-6 left-0 hidden size-18 items-center justify-center font-heading font-semibold sm:flex',
                    current
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-tonal text-tonal-foreground'
                  )}
                >
                  {isDegree ? <GraduationCap className="size-7" /> : monogram(entry.company)}
                </span>
                <div
                  className={cn(
                    'rounded-2xl p-5 sm:p-8',
                    current
                      ? 'bg-primary-container text-primary-container-foreground [--muted-foreground:var(--foreground)]'
                      : 'bg-card'
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                    <div className="min-w-0">
                      <h2 className="text-2xl leading-snug font-semibold">{job.title}</h2>
                      <p className="mt-1 flex flex-wrap items-center gap-x-2">
                        {entry.link ? (
                          <a
                            href={entry.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                          >
                            {entry.company}
                            <ArrowUpRight className="size-4" />
                          </a>
                        ) : (
                          <span className="font-medium">{entry.company}</span>
                        )}
                      </p>
                    </div>
                    <p className="font-mono text-sm text-muted-foreground tabular-nums">
                      {job.start ? `${job.start} – ${job.end}` : job.end}
                    </p>
                  </div>

                  {entry.badges.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {entry.badges.map((badge) => (
                        <li
                          key={badge}
                          className="inline-flex items-center gap-1.5 rounded-full bg-background/80 px-3 py-1 text-xs font-medium text-foreground"
                        >
                          {badge === 'Star of the Month' && <Award className="size-3.5 text-primary" />}
                          {badge}
                        </li>
                      ))}
                    </ul>
                  )}

                  <ul className="mt-5 list-disc space-y-2.5 pl-5 text-sm leading-relaxed sm:text-base">
                    {job.description.map((line) => (
                      <li key={line}>
                        <Line text={line} />
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })
        )}
      </ol>
    </>
  )
}
