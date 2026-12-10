import Hero from '@/components/hero';
import Projects from '@/components/projects';
import Skills from '@/components/skills';
import Experience from '@/components/experience';

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur-sm">
        <nav aria-label="Portfolio navigation" className="container mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <a href="#hero" className="font-bold text-primary">VK / Portfolio</a>
          <div className="flex flex-wrap gap-4 text-sm">
            <a href="#projects" className="hover:text-primary">Projects</a>
            <a href="#skills" className="hover:text-primary">Skills</a>
            <a href="#experience-section" className="hover:text-primary">Experience</a>
          </div>
        </nav>
      </header>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col gap-20 md:gap-28">
          <Hero />
          <Projects />
          <Skills />
          <div className="scroll-mt-24" id="experience-section"><Experience /></div>
        </div>
      </main>
      <footer className="text-center py-8 text-muted-foreground text-sm border-t">
        <p>Built by Vikash Kumar. AI, software engineering and quantitative research.</p>
      </footer>
    </div>
  );
}
