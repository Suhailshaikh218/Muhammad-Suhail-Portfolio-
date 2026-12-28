import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { CertificatesSection } from '@/components/sections/CertificatesSection'
import { ContactSection } from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary-600 focus:text-white focus:rounded">
        Skip to main content
      </a>
      
      <Navigation />
      
      <main id="main-content" className="relative">
        <HeroSection />
        
        <AboutSection />
        
        <ProjectsSection />
        
        <SkillsSection />
        
        <ExperienceSection />
        
        <CertificatesSection />
        
        <ContactSection />
      </main>
      
      <Footer />
    </>
  )
}
