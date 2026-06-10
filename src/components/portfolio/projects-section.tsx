import { Link } from '@tanstack/react-router'
import { ExternalLink, FileText } from 'lucide-react'

import { SectionHeading } from '@/components/portfolio/section-heading'
import { Reveal } from '@/components/portfolio/reveal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { projects } from '@/data/portfolio'

export function ProjectsSection() {
  return (
    <section id="projects" className="section-band bg-primary">
      <div className="site-container">
        <SectionHeading title="PROJECTS" />
        <div className="grid gap-7">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.04}>
              <Card className="group grid gap-5 border-0 p-6 transition-transform motion-safe:hover:-translate-y-1 md:p-8">
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0">
                    <h3 className="text-2xl font-black">
                      <Link
                        className="outline-none group-hover:underline focus-visible:underline"
                        to="/projects/$projectSlug"
                        params={{ projectSlug: project.slug }}
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-muted-foreground mt-2 text-sm font-semibold">
                      {project.period}
                    </p>
                  </div>
                  <Badge variant="secondary">{project.role}</Badge>
                </div>
                <p className="text-base leading-8 font-semibold">
                  {project.summary}
                </p>
                <ul className="text-muted-foreground marker:text-primary grid list-disc gap-2 pl-5 text-sm leading-7">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="flex flex-col gap-5 pt-1 md:flex-row md:items-center md:justify-between">
                  <p className="text-muted-foreground text-xs font-semibold">
                    {project.stacks.join(', ')}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button className="h-8 px-3 text-xs" asChild>
                      <Link
                        to="/projects/$projectSlug"
                        params={{ projectSlug: project.slug }}
                      >
                        상세보기
                      </Link>
                    </Button>
                    {[
                      {
                        label: 'README',
                        href: project.links.readme,
                      },
                      {
                        label: 'DEMO',
                        href: project.links.demo,
                      },
                    ]
                      .filter((link): link is { label: string; href: string } =>
                        Boolean(link.href),
                      )
                      .map((link) => (
                        <Button
                          key={link.label}
                          className="h-8 px-3 text-xs"
                          variant={
                            link.label === 'README' ? 'default' : 'outline'
                          }
                          asChild
                        >
                          <a href={link.href} target="_blank" rel="noreferrer">
                            {link.label === 'README' ? (
                              <FileText aria-hidden="true" />
                            ) : (
                              <ExternalLink aria-hidden="true" />
                            )}
                            {link.label}
                          </a>
                        </Button>
                      ))}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
