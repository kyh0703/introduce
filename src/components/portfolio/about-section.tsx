import { SectionHeading } from '@/components/portfolio/section-heading'
import { Reveal } from '@/components/portfolio/reveal'
import { profileItems } from '@/data/portfolio'

export function AboutSection() {
  return (
    <section id="about" className="section-band bg-background">
      <div className="site-container">
        <SectionHeading title="ABOUT ME" />
        <dl className="grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          {profileItems.map((item, index) => {
            const Icon = item.icon

            return (
              <Reveal
                key={item.label}
                className="flex items-center gap-4"
                delay={index * 0.04}
              >
                <Icon
                  className="size-8 shrink-0 text-neutral-700"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-sm font-black">{item.label}</dt>
                  <dd className="text-muted-foreground mt-1 text-sm break-words">
                    {'href' in item ? (
                      <a
                        className="hover:text-foreground transition-colors hover:underline"
                        href={item.href}
                      >
                        {item.value}
                      </a>
                    ) : Array.isArray(item.value) ? (
                      <ul className="grid gap-1">
                        {item.value.map((value) => (
                          <li key={value}>{value}</li>
                        ))}
                      </ul>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              </Reveal>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
