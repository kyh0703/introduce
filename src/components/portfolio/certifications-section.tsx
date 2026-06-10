import { Award, ExternalLink } from 'lucide-react'

import { SectionHeading } from '@/components/portfolio/section-heading'
import { Reveal } from '@/components/portfolio/reveal'
import { Card } from '@/components/ui/card'
import { certificates } from '@/data/portfolio'

export function CertificationsSection() {
  return (
    <section id="certifications" className="section-band bg-background">
      <div className="site-container">
        <SectionHeading title="CERTIFICATIONS" />
        {certificates.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {certificates.map((certificate, index) => (
              <Reveal
                key={`${certificate.title}-${certificate.issuer}`}
                delay={index * 0.04}
              >
                <Card className="bg-secondary grid gap-4 border-0 p-6 transition-transform motion-safe:hover:-translate-y-1 md:p-8">
                  <div className="flex items-start gap-4">
                    {certificate.logoSrc ? (
                      <div className="flex size-14 shrink-0 items-center justify-center">
                        <img
                          className="max-h-14 max-w-14 object-contain"
                          src={certificate.logoSrc}
                          alt={
                            certificate.logoAlt ??
                            `${certificate.title} certificate logo`
                          }
                        />
                      </div>
                    ) : (
                      <div className="bg-primary flex size-12 shrink-0 items-center justify-center rounded-md">
                        <Award className="size-6" aria-hidden="true" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="text-xl font-black">
                        {certificate.credentialUrl ? (
                          <a
                            className="inline-flex items-center gap-1 hover:underline"
                            href={certificate.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {certificate.title}
                            <ExternalLink
                              className="size-4 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          certificate.title
                        )}
                      </h3>
                      <p className="text-muted-foreground mt-1 text-sm font-semibold">
                        {certificate.issuedAt
                          ? `${certificate.issuer} · ${certificate.issuedAt}`
                          : certificate.issuer}
                      </p>
                    </div>
                  </div>
                  {certificate.description ? (
                    <p className="text-muted-foreground text-sm leading-7">
                      {certificate.description}
                    </p>
                  ) : null}
                </Card>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <Card className="bg-secondary border-0 p-6 text-center md:p-8">
              <p className="text-muted-foreground text-sm font-semibold">
                자격증 정보는 확인 후 업데이트 예정입니다.
              </p>
            </Card>
          </Reveal>
        )}
      </div>
    </section>
  )
}
