import { ScrollReveal } from '@/components/scroll-reveal'
import { SectionHeading } from '@/components/section-heading'
import { experience } from '@/lib/portfolio-data'
import { Briefcase } from 'lucide-react'

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 lg:px-8">
      <SectionHeading
        index="experience"
        title="Experience & Activities"
        description="Perjalanan belajar, proyek, dan kegiatan yang membentuk kemampuan saya."
      />

      <div className="relative mt-12 pl-8 sm:pl-10">
        {/* Vertical line */}
        <span
          aria-hidden="true"
          className="absolute left-[0.4375rem] top-2 bottom-2 w-px bg-border sm:left-[0.5625rem]"
        />

        <ol className="space-y-8">
          {experience.map((item, i) => (
            <ScrollReveal as="li" key={item.role + i} delay={i * 90} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-8 top-1.5 flex size-4 items-center justify-center rounded-full border-2 border-primary bg-background sm:-left-10"
              >
                <span className="size-1.5 rounded-full bg-primary" />
              </span>

              <div className="rounded-xl border border-border/70 bg-card/50 p-5 transition-colors hover:border-primary/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Briefcase className="size-4" />
                    </span>
                    <h3 className="font-semibold">{item.role}</h3>
                  </div>
                  <span className="rounded-full border border-border/60 bg-background/50 px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                    {item.date}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-primary/90">
                  {item.organization}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
