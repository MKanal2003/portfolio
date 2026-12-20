import { ArchitectureDiagrams } from '@/components/architecture'
import { GitHubActivity } from '@/components/github-activity'
import { Hero } from '@/components/hero'
import { AboutSection } from '@/components/home/about-section'
import { ConnectSection } from '@/components/home/connect-section'
import { FeaturedProjects } from '@/components/home/featured-projects'
import { Certifications } from '@/components/home/certifications'
import { FocusSection } from '@/components/home/focus-section'
import { SkillsCategorized } from '@/components/skills-categorized'

export default function Home() {
  return (
    <div className="flex flex-col gap-20 sm:gap-28">
      <Hero />
      <AboutSection />
      <FeaturedProjects />
      <FocusSection />
      <Certifications />
      <SkillsCategorized />
      <ArchitectureDiagrams />
      <GitHubActivity />
      <ConnectSection />
    </div>
  )
}
