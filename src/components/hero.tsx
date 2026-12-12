import {
  Github,
  Linkedin,
  ArrowUpRight,
  ArrowRight,
  FileText,
  Code2,
  BrainCircuit,
  Layers
} from 'lucide-react';

import { projects } from '@/lib/portfolio-data';

export default function Hero() {
  return (
    <section
      id="hero"
      className="scroll-mt-24 grid items-center gap-12 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:py-20"
    >
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-800">
          <span className="h-2 w-2 rounded-full bg-teal-600" />
          Open to early-career engineering opportunities
        </div>

        <p className="mt-7 text-lg font-semibold text-blue-700">
          Hello, I am Vikash Kumar.
        </p>

        <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Building intelligent software for{' '}
          <span className="text-blue-700">
            real-world problems.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
          Computer Science Engineering graduate focused on
          AI and machine learning, full-stack development,
          healthcare research, enterprise automation and
          quantitative analytics.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Explore my work
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="https://drive.google.com/file/d/1zCbfyBu43idkoxe664fYXnlmOb36mF1V/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border bg-white px-5 py-3 font-semibold text-slate-800 hover:border-blue-400"
          >
            <FileText className="h-4 w-4" />
            View Resume
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium text-slate-600">
          <a
            href="https://github.com/Vikashkumar9262"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-blue-700"
          >
            <Github className="h-5 w-5" /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/vikash-kumar-5b2b9b31b"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-blue-700"
          >
            <Linkedin className="h-5 w-5" /> LinkedIn
          </a>
          <a
            href="https://www.kaggle.com/vikashkumar9262"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-blue-700"
          >
            Kaggle <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-7 text-white shadow-xl sm:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-blue-500/20 blur-3xl"
        />

        <p className="relative text-xs font-semibold uppercase tracking-widest text-blue-300">
          Engineering focus
        </p>

        <div className="relative mt-7 space-y-4">
          {[
            {
              icon: BrainCircuit,
              title: 'Artificial Intelligence',
              description: 'LLMs, RAG, computer vision and deep learning'
            },
            {
              icon: Code2,
              title: 'Software Engineering',
              description: 'Full-stack applications, REST APIs and testing'
            },
            {
              icon: Layers,
              title: 'Applied Research',
              description: 'Healthcare AI, CRM and quantitative analytics'
            }
          ].map(item => (
            <div
              key={item.title}
              className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <item.icon className="mt-1 h-6 w-6 shrink-0 text-blue-300" />
              <div>
                <h2 className="font-semibold">{item.title}</h2>
                <p className="mt-1 text-sm text-slate-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="relative mt-8 border-t border-white/15 pt-6">
          <p className="text-3xl font-bold">{projects.length}</p>
          <p className="mt-1 text-sm text-slate-300">
            Selected public projects
          </p>
        </div>
      </div>
    </section>
  );
}