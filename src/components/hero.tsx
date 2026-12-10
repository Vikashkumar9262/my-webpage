import { Button } from '@/components/ui/button';
import { Github, FileText, Linkedin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="scroll-mt-24 flex flex-col items-center text-center pt-12 md:pt-20">
      <p className="text-sm font-semibold tracking-wide text-primary">Computer Science Engineering Graduate</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
        <span className="text-primary">&gt;</span> Vikash Kumar
      </h1>
      <p className="mt-4 text-xl font-semibold sm:text-2xl">AI/ML &amp; Full-Stack Software Engineering</p>
      <p className="mt-4 max-w-2xl text-muted-foreground md:text-xl">
        I build AI assistants, machine learning systems, full-stack web applications, Salesforce automation and quantitative analytics tools. Explore my projects and engineering work on GitHub.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg"><a href="#projects">Explore Projects</a></Button>
        <Button asChild variant="secondary" size="lg">
          <a href="https://drive.google.com/file/d/1zCbfyBu43idkoxe664fYXnlmOb36mF1V/view?usp=drive_link" target="_blank" rel="noopener noreferrer"><FileText className="mr-2" /> View Resume</a>
        </Button>
        <Button asChild variant="secondary" size="lg">
          <a href="https://github.com/Vikashkumar9262?tab=repositories" target="_blank" rel="noopener noreferrer"><Github className="mr-2" /> GitHub</a>
        </Button>
        <Button asChild variant="secondary" size="lg">
          <a href="https://www.linkedin.com/in/vikash-kumar-5b2b9b31b" target="_blank" rel="noopener noreferrer"><Linkedin className="mr-2" /> LinkedIn</a>
        </Button>
        <Button asChild variant="secondary" size="lg">
          <a href="https://www.kaggle.com/vikashkumar9262" target="_blank" rel="noopener noreferrer">Kaggle</a>
        </Button>
      </div>
    </section>
  );
}
