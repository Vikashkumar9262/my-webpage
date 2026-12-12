import Hero from '@/components/hero';
import Projects from '@/components/projects';
import Skills from '@/components/skills';
import Experience from '@/components/experience';

import {
  Github,
  Linkedin,
  ArrowUpRight
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <nav
          aria-label="Portfolio navigation"
          className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-10"
        >
          <a
            href="#hero"
            className="flex items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 font-bold text-white">
              VK
            </span>

            <span className="font-bold text-slate-900">
              Vikash Kumar
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600 sm:gap-6">
            <a href="#projects" className="hover:text-blue-700">
              Projects
            </a>
            <a href="#skills" className="hover:text-blue-700">
              Skills
            </a>
            <a href="#experience" className="hover:text-blue-700">
              About
            </a>
            <a
              href="https://www.linkedin.com/in/vikash-kumar-5b2b9b31b"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
            >
              Connect
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-5 lg:px-10">
        <Hero />

        <section
          aria-label="Selected project results"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            {
              value: '100%',
              title: 'Apex code coverage',
              description: 'Salesforce development org'
            },
            {
              value: '800',
              title: 'Validated research X-rays',
              description: 'TB-Screen AI dataset'
            },
            {
              value: '38',
              title: 'Passing V4 tests',
              description: 'MediVision documented tests'
            },
            {
              value: '3',
              title: 'Active Salesforce Flows',
              description: 'Service automation project'
            }
          ].map(item => (
            <div
              key={item.title}
              className="portfolio-card p-6"
            >
              <p className="text-3xl font-bold text-blue-700">
                {item.value}
              </p>
              <p className="mt-2 font-semibold text-slate-900">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {item.description}
              </p>
            </div>
          ))}
        </section>

        <div className="space-y-24 py-20">
          <Projects />
          <Skills />
          <Experience />

          <section className="rounded-3xl bg-slate-900 p-8 text-white sm:p-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-300">
              Let's connect
            </p>

            <h2 className="mt-4 text-3xl font-bold">
              Interested in working together?
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-slate-300">
              Explore my source code, connect professionally,
              or use the JARVIS portfolio assistant to learn
              more about my technical projects and background.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/in/vikash-kumar-5b2b9b31b"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>

              <a
                href="https://github.com/Vikashkumar9262"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t bg-white px-5 py-8 text-center text-sm text-slate-600">
        <p>Designed and built by Vikash Kumar.</p>
        <p className="mt-2 text-xs">
          Independent portfolio projects and research prototypes.
        </p>
      </footer>
    </div>
  );
}