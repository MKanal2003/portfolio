
import { ArchitectureDiagrams } from '@/components/architecture'
import { GitHubActivity } from '@/components/github-activity'
import { Hero } from '@/components/hero'
import { AboutSection } from '@/components/home/about-section'
import { ConnectSection } from '@/components/home/connect-section'
import { FeaturedProjects } from '@/components/home/featured-projects'
import { Certifications } from '@/components/home/certifications'
import { FocusSection } from '@/components/home/focus-section'
import { SkillsCategorized } from '@/components/skills-categorized'
import { getStructuredData } from '@/lib/structured-data'

export default function Home() {
  const structuredData = getStructuredData()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            '\\u003c'
          ),
        }}
      />

      <main className="flex flex-col gap-20 sm:gap-28">
        <Hero />
        <AboutSection />
        <FeaturedProjects />
        <FocusSection />
        <Certifications />
        <SkillsCategorized />
        <ArchitectureDiagrams />
        <GitHubActivity />
        <ConnectSection />
      </main>
    </>
  )
}
