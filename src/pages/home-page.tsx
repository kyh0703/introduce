import { AboutSection } from '@/components/portfolio/about-section'
import { ArchivingSection } from '@/components/portfolio/archiving-section'
import { CareerSection } from '@/components/portfolio/career-section'
import { CertificationsSection } from '@/components/portfolio/certifications-section'
import { HeroSection } from '@/components/portfolio/hero-section'
import { ProjectsSection } from '@/components/portfolio/projects-section'
import { SkillsSection } from '@/components/portfolio/skills-section'

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <CertificationsSection />
      <ArchivingSection />
      <ProjectsSection />
      <CareerSection />
    </main>
  )
}
