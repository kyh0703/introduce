import { Link } from '@tanstack/react-router'

import { SectionHeading } from '@/components/portfolio/section-heading'
import { Reveal } from '@/components/portfolio/reveal'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { careers } from '@/data/portfolio'

export function CareerSection() {
  return (
    <section id="career" className="section-band bg-background">
      <div className="site-container">
        <SectionHeading title="CAREER" />
        <div className="grid gap-6">
          {careers.map((career, index) => (
            <Reveal key={career.company} delay={index * 0.04}>
              <Card className="bg-secondary grid gap-6 border-0 p-6 transition-transform motion-safe:hover:-translate-y-1 md:grid-cols-[72px_1fr] md:p-8">
                <div className="bg-primary flex size-16 items-center justify-center rounded-md text-lg font-black">
                  {career.badge}
                </div>
                <div className="grid gap-4">
                  <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                    <h3 className="text-2xl font-black">{career.company}</h3>
                    <p className="text-muted-foreground text-sm font-semibold">
                      {career.period}
                    </p>
                  </div>
                  <p className="text-sm font-bold">{career.role}</p>
                  <p className="text-muted-foreground text-sm leading-7">
                    {career.description}
                  </p>
                  <ul className="text-muted-foreground marker:text-primary grid list-disc gap-2 pl-5 text-sm leading-7">
                    {career.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Button asChild>
            <Link to="/career">경력기술서 보기</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
