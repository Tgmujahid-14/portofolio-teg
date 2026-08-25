import { ScrollReveal } from '@/components/scroll-reveal'
import { SectionHeading } from '@/components/section-heading'
import { aboutPoints, stats } from '@/lib/portfolio-data'
import { Check } from 'lucide-react'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 lg:px-8">
      <SectionHeading
        index="about"
        title="About Me"
        description="Sedikit tentang latar belakang, minat, dan tujuan saya di bidang teknologi."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal className="space-y-5">
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Saya seorang siswa Sekolah Menengah Kejuruan (SMK) jurusan{' '}
            <span className="text-foreground">RPL/PPLG</span> yang antusias
            mempelajari pengembangan website dan teknologi informasi. Saya
            senang membangun website yang responsif dan fungsional, serta terus
            mengasah kemampuan agar siap terjun ke dunia profesional.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {aboutPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                  <Check className="size-3" />
                </span>
                <span className="leading-relaxed text-muted-foreground">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={120} className="grid grid-cols-2 gap-4 self-start">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-xl border border-border/70 bg-card/50 p-5 transition-colors hover:border-primary/40"
            >
              <div className="pointer-events-none absolute -right-6 -top-6 size-20 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-0" />
              <p className="font-mono text-3xl font-semibold text-primary">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  )
}
