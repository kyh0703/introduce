import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SectionHeading } from '@/components/portfolio/section-heading'
import { Reveal } from '@/components/portfolio/reveal'
import { skillGroups } from '@/data/portfolio'

export function SkillsSection() {
  return (
    <section id="skills" className="section-band bg-primary">
      <div className="site-container">
        <SectionHeading title="SKILLS" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <Reveal key={group.title} delay={index * 0.04}>
                <Card className="min-h-44 border-0 transition-transform motion-safe:hover:-translate-y-1">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Icon
                        className="text-primary size-5"
                        aria-hidden="true"
                      />
                      {group.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-muted-foreground marker:text-primary grid list-disc gap-2 pl-5 text-sm">
                      {group.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
