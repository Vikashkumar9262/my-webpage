import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { skillGroups } from '@/lib/portfolio-data';

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Technical Skills</h2>
        <p className="mt-4 mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
          Technologies used in my projects, training and independent learning.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(group => (
          <Card key={group.title} className="bg-secondary/50 border-secondary">
            <CardHeader><CardTitle className="text-primary">{group.title}</CardTitle></CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {group.skills.map(skill => <Badge key={skill} variant="outline" className="whitespace-normal text-left">{skill}</Badge>)}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
