"use client";

import { useState } from 'react';

import {
  BrainCircuit,
  Code2,
  HeartPulse,
  ChartNoAxesCombined,
  Cloud,
  Github,
  ArrowUpRight,
  Search
} from 'lucide-react';

import {
  projects,
  categories,
  type Category
} from '@/lib/portfolio-data';

type Filter = 'All' | Category;

const filters: Filter[] = ['All', ...categories];

function projectStyle(category: Category) {
  switch (category) {
    case 'Healthcare AI':
      return {
        icon: HeartPulse,
        style: 'bg-teal-50 text-teal-800'
      };

    case 'AI & ML':
      return {
        icon: BrainCircuit,
        style: 'bg-violet-50 text-violet-700'
      };

    case 'Data & Quant':
      return {
        icon: ChartNoAxesCombined,
        style: 'bg-amber-50 text-amber-800'
      };

    case 'Salesforce':
      return {
        icon: Cloud,
        style: 'bg-sky-50 text-sky-700'
      };

    default:
      return {
        icon: Code2,
        style: 'bg-blue-50 text-blue-700'
      };
  }
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const search = query.trim().toLowerCase();

  const matching = projects.filter(project => {
    const categoryMatches =
      filter === 'All' ||
      project.categories.includes(filter);

    const searchable = [
      project.title,
      project.description,
      project.highlight,
      ...project.categories,
      ...project.techStack
    ].join(' ').toLowerCase();

    return categoryMatches && searchable.includes(search);
  });

  const visible =
    expanded || search || filter !== 'All'
      ? matching
      : matching.slice(0, 6);

  return (
    <section id="projects" className="scroll-mt-24">
      <div>
        <p className="section-label">Selected engineering work</p>
        <h2 className="section-heading">Projects</h2>
        <p className="section-description">
          Explore the problems I have worked on, the
          technologies used, documented results and
          engineering decisions behind each project.
        </p>
      </div>

      <div className="mt-7 rounded-2xl border bg-white p-4">
        <div className="relative">
          <Search className="absolute left-3 top-3.5 h-5 w-5 text-slate-500" />

          <input
            value={query}
            onChange={event => {
              setQuery(event.target.value);
              setExpanded(false);
            }}
            aria-label="Search projects"
            placeholder="Search projects or skills..."
            className="w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {filters.map(item => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => {
                setFilter(item);
                setExpanded(false);
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                filter === item
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p
        className="my-5 text-sm text-slate-600"
        aria-live="polite"
      >
        Showing {visible.length} of {matching.length} projects
      </p>

      {visible.length === 0 && (
        <div className="rounded-2xl border bg-white p-8 text-center">
          <p>No matching projects found.</p>

          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFilter('All');
            }}
            className="mt-3 font-semibold text-blue-700"
          >
            Reset filters
          </button>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map(project => {
          const visual = projectStyle(project.categories[0]);
          const Icon = visual.icon;

          return (
            <article
              key={project.githubUrl}
              className="portfolio-card flex flex-col overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className={`rounded-xl p-3 ${visual.style}`}>
                    <Icon className="h-6 w-6" />
                  </div>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-600">
                    {project.categories[0]}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {project.description}
                </p>

                <div className="mt-5 rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Engineering highlight
                  </p>
                  <p className="mt-2 text-sm font-medium leading-6 text-slate-800">
                    {project.highlight}
                  </p>
                </div>
              </div>

              <div className="mt-auto px-6 pb-5">
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map(tech => (
                    <span
                      key={tech}
                      className="rounded-md border bg-white px-2 py-1 text-xs text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t px-6 py-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="flex items-center justify-between text-sm font-semibold text-blue-700 hover:text-blue-900"
                >
                  <span className="flex items-center gap-2">
                    <Github className="h-4 w-4" />
                    View project
                  </span>

                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {!search &&
          filter === 'All' &&
          matching.length > 6 && (
            <button
              type="button"
              onClick={() => setExpanded(value => !value)}
              className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              {expanded
                ? 'Show fewer projects'
                : `Explore all ${matching.length} projects`}
            </button>
          )}

        <a
          href="https://github.com/Vikashkumar9262?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:border-blue-400"
        >
          <Github className="h-4 w-4" />
          All GitHub repositories
        </a>
      </div>
    </section>
  );
}