import { Link, useParams } from '@tanstack/react-router'
import { ArrowLeft, ExternalLink, FileText } from 'lucide-react'
import type { ReactNode } from 'react'

import { SectionHeading } from '@/components/portfolio/section-heading'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { projects } from '@/data/portfolio'

export function ProjectDetailPage() {
  const { projectSlug } = useParams({ strict: false }) as {
    projectSlug: string
  }
  const project = projects.find((item) => item.slug === projectSlug)

  if (!project) {
    return (
      <main className="bg-background min-h-screen pt-28">
        <section className="site-container py-20">
          <SectionHeading title="PROJECT NOT FOUND" />
          <div className="flex justify-center">
            <Button asChild>
              <Link to="/">
                <ArrowLeft aria-hidden="true" />
                돌아가기
              </Link>
            </Button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="bg-background pt-14">
      <section className="border-border border-b bg-neutral-950 text-white">
        <div className="site-container grid gap-8 py-20 md:py-24">
          <Button className="w-fit text-white" variant="ghost" asChild>
            <Link to="/">
              <ArrowLeft aria-hidden="true" />
              목록으로
            </Link>
          </Button>
          <div className="grid gap-5">
            <Badge className="w-fit">{project.role}</Badge>
            <h1 className="max-w-4xl text-4xl leading-tight font-black md:text-6xl">
              {project.title}
            </h1>
            <p className="max-w-3xl text-lg leading-8 font-semibold text-white/78">
              {project.summary}
            </p>
            <p className="text-primary text-sm font-bold">{project.period}</p>
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="site-container grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="grid gap-8">
            <DetailBlock title="문제 정의">
              <p>{project.detail.problem}</p>
            </DetailBlock>
            <DetailBlock title="해결 방식">
              <ul className="marker:text-primary grid list-disc gap-2 pl-5">
                {project.detail.solution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </DetailBlock>
            <DetailBlock title="성과">
              <ul className="marker:text-primary grid list-disc gap-2 pl-5">
                {project.detail.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </DetailBlock>
            <DetailBlock title="담당 업무">
              <ul className="marker:text-primary grid list-disc gap-2 pl-5">
                {project.detail.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </DetailBlock>
          </div>

          <aside className="border-border bg-card grid h-fit gap-6 rounded-md border p-6">
            <h2 className="text-lg font-black">Project Info</h2>
            <dl className="grid gap-5 text-sm">
              <div>
                <dt className="font-black">기간</dt>
                <dd className="text-muted-foreground mt-1">{project.period}</dd>
              </div>
              <div>
                <dt className="font-black">기술</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {project.stacks.map((stack) => (
                    <Badge key={stack} variant="secondary">
                      {stack}
                    </Badge>
                  ))}
                </dd>
              </div>
            </dl>
            {project.links.readme || project.links.demo ? (
              <div className="grid gap-2 pt-2">
                {project.links.readme ? (
                  <Button asChild>
                    <a
                      href={project.links.readme}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FileText aria-hidden="true" />
                      README
                    </a>
                  </Button>
                ) : null}
                {project.links.demo ? (
                  <Button variant="outline" asChild>
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink aria-hidden="true" />
                      DEMO
                    </a>
                  </Button>
                ) : null}
              </div>
            ) : null}
          </aside>
        </div>
      </section>
    </main>
  )
}

function DetailBlock({
  children,
  title,
}: {
  children: ReactNode
  title: string
}) {
  return (
    <Card className="bg-secondary grid gap-5 border-0 p-6 md:p-8">
      <h2 className="text-2xl font-black">{title}</h2>
      <div className="text-muted-foreground grid gap-2 text-sm leading-8">
        {children}
      </div>
    </Card>
  )
}
