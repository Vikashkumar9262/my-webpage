import {
  Code2,
  Server,
  BrainCircuit,
  Bot,
  ChartNoAxesCombined,
  Cloud,
  ShieldCheck,
  HeartPulse
} from 'lucide-react';

import { skillGroups } from '@/lib/portfolio-data';

const icons = [
  HeartPulse,
  Code2,
  Server,
  BrainCircuit,
  Bot,
  ChartNoAxesCombined,
  Cloud,
  ShieldCheck
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <p className="section-label">Technical capabilities</p>
      <h2 className="section-heading">My engineering toolkit</h2>
      <p className="section-description">
        Technologies used across practical projects,
        academic training and independent learning.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {skillGroups.map((group, index) => {
          const Icon = icons[index % icons.length];

          return (
            <div
              key={group.title}
              className="portfolio-card p-5"
            >
              <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-700">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="mt-4 font-bold text-slate-900">
                {group.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map(skill => (
                  <span
                    key={skill}
                    className="rounded-md bg-slate-100 px-2 py-1 text-xs leading-5 text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}