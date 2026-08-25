import { ScrollReveal } from '@/components/scroll-reveal'
import { SectionHeading } from '@/components/section-heading'
import { certificates } from '@/lib/portfolio-data'
import { Award, Eye } from 'lucide-react'

export function Certificates() {
  return (
    <section
      id="certificates"
      className="relative scroll-mt-20 border-y border-border/60 bg-card/20 py-20"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          index="certificates"
          title="Certificates"
          description="Sertifikat dan penghargaan yang saya peroleh. Ganti dengan sertifikat asli Anda."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, i) => (
            <ScrollReveal
              key={cert.title + i}
              delay={i * 80}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/50 transition-all hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-border/60">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.image || '/placeholder.svg'}
                  alt={`${cert.title} certificate`}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute inset-0 flex items-center justify-center bg-background/70 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                  aria-label={`View ${cert.title}`}
                >
                  <span className="inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-sm font-medium text-primary">
                    <Eye className="size-4" />
                    View Certificate
                  </span>
                </a>
              </div>
              <div className="flex items-start gap-3 p-5">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Award className="size-4.5" />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-semibold">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  <p className="mt-1 font-mono text-xs text-primary/80">
                    {cert.date}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
