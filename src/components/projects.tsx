'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github } from 'lucide-react';
import { categories, projects, type Category } from '@/lib/portfolio-data';

const filters = ['All', ...categories] as const;
type Filter = 'All' | Category;

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All');
  const visible = filter === 'All' ? projects : projects.filter(project => project.categories.includes(filter));
  return (
    <section id="projects" className="scroll-mt-24 space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Selected Projects</h2>
        <p className="mt-4 mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
          Practical work across AI, software engineering, Salesforce and financial analytics. Explore the source code, documentation and project limitations.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2" aria-label="Filter projects">
        {filters.map(item => (
          <Button key={item} type="button" variant={filter === item ? 'default' : 'outline'}
            aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</Button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground text-center" aria-live="polite">{visible.length} projects</p>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {visible.map(project => (
          <Card key={project.title} className="flex flex-col bg-secondary/50 border-secondary">
            <CardHeader className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {project.categories.map(category => <Badge key={category} variant="secondary">{category}</Badge>)}
              </div>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription className="leading-relaxed">{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <p className="border-l-2 border-primary pl-3 text-sm leading-relaxed text-foreground">{project.highlight}</p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map(tech => <Badge key={tech} variant="outline">{tech}</Badge>)}
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild variant="outline" className="w-full sm:w-auto">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source code for ${project.title}`}>
                  <Github className="h-4 w-4 mr-2" /> Source Code
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      <div className="text-center">
        <Button asChild variant="secondary"><a href="https://github.com/Vikashkumar9262?tab=repositories" target="_blank" rel="noopener noreferrer">View all repositories</a></Button>
      </div>
    </section>
  );
}
