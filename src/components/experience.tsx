import {
  GraduationCap,
  BriefcaseBusiness,
  Award,
  BookOpen
} from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <p className="section-label">My background</p>
      <h2 className="section-heading">Experience & Education</h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="portfolio-card p-7">
          <BriefcaseBusiness className="h-7 w-7 text-blue-700" />
          <h3 className="mt-4 text-lg font-bold">
            Make360
          </h3>
          <p className="mt-2 font-medium text-slate-800">
            Data & Software Engineering Intern
          </p>
          <p className="mt-1 text-sm text-slate-500">
            June 2024 - July 2024
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Worked on Python and SQL data workflows,
            extraction, transformation, validation,
            modular APIs, documentation and technical
            troubleshooting.
          </p>
        </div>

        <div className="portfolio-card p-7">
          <GraduationCap className="h-7 w-7 text-blue-700" />
          <h3 className="mt-4 text-lg font-bold">
            Chandigarh Group of Colleges
          </h3>
          <p className="mt-2 font-medium text-slate-800">
            B.Tech in Computer Science Engineering
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Graduated May 2026
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Computer science, software development,
            data structures, machine learning and
            statistical foundations.
          </p>
        </div>

        <div className="portfolio-card p-7">
          <BookOpen className="h-7 w-7 text-blue-700" />
          <h3 className="mt-4 text-lg font-bold">
            WorldQuant University
          </h3>
          <p className="mt-2 font-medium text-slate-800">
            M.Sc. in Financial Engineering
          </p>
          <p className="mt-1 text-sm text-slate-500">
            In progress
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Financial mathematics, statistics,
            quantitative research and computational
            finance.
          </p>
        </div>

        <div className="portfolio-card p-7">
          <Award className="h-7 w-7 text-blue-700" />
          <h3 className="mt-4 text-lg font-bold">
            Training & Continuous Learning
          </h3>

          <ul className="mt-4 list-disc space-y-3 pl-5 text-sm text-slate-600">
            <li>WorldQuant University - Applied Data Science Lab</li>
            <li>AWS Academy - Data Engineering</li>
            <li>AWS Academy - Cloud Foundations</li>
            <li>Independent AI and software engineering projects</li>
          </ul>
        </div>
      </div>
    </section>
  );
}