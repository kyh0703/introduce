import { ExternalLink } from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SectionHeading } from '@/components/portfolio/section-heading'
import { Reveal } from '@/components/portfolio/reveal'
import { archives } from '@/data/portfolio'

export function ArchivingSection() {
  return (
    <section id="archiving" className="section-band bg-background">
      <div className="site-container">
        <SectionHeading title="ARCHIVING" />
        <div className="grid gap-5 md:grid-cols-2">
          {archives.map((archive, index) => {
            const Icon = archive.icon

            return (
              <Reveal key={archive.title} delay={index * 0.04}>
                <Card className="bg-secondary motion-safe:hover:-translate-y-1 h-full border-0 transition-transform">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl">
                      <Icon className="size-7" aria-hidden="true" />
                      {archive.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    <a
                      className="inline-flex w-fit items-center gap-1 text-sm font-bold text-blue-700 hover:underline"
                      href={archive.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {archive.href.replace('https://', '')}
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                    <p className="text-muted-foreground text-sm leading-7">
                      {archive.description}
                    </p>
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
