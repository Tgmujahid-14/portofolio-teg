import { ScrollReveal } from '@/components/scroll-reveal'
import { SectionHeading } from '@/components/section-heading'
import { skillCategories, type Skill } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'
import {
  Braces,
  Code,
  Database,
  Globe,
  Lightbulb,
  Palette,
  Server,
  Settings,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  code: Code,
  palette: Palette,
  braces: Braces,
  server: Server,
  database: Database,
  globe: Globe,
  settings: Settings,
  lightbulb: Lightbulb,
}

const levelStyles: Record<Skill['level'], string> = {
  Intermediate: 'text-primary border-primary/30 bg-primary/10',
  Beginner: 'text-chart-2 border-chart-2/30 bg-chart-2/10',
  Learning: 'text-muted-foreground border-border bg-muted/50',
}

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const Icon = iconMap[skill.icon] ?? Code
  return (
    <ScrollReveal
      delay={index * 60}
      className="group relative flex flex-col gap-4 rounded-xl border border-border/70 bg-card/50 p-5 transition-all hover:-translate-y-1 hover:border-primary/40"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-11 items-center justify-center rounded-lg border border-border/70 bg-background/60 text-primary transition-colors group-hover:border-primary/40 group-hover:bg-primary/10">
          <Icon className="size-5" />
        </span>
        <span
          className={cn(
            'rounded-full border px-2.5 py-0.5 font-mono text-[0.7rem]',
            levelStyles[skill.level],
          )}
        >
          {skill.level}
        </span>
      </div>
      <div className="space-y-1">
        <h3 className="font-semibold">{skill.name}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {skill.description}
        </p>
      </div>
      <div
        className="mt-auto h-1.5 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={skill.progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name} proficiency`}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary/70 to-primary"
          style={{ width: `${skill.progress}%` }}
        />
      </div>
    </ScrollReveal>
  )
}

export function Skills() {
  let counter = 0
  return (
    <section
      id="skills"
      className="relative scroll-mt-20 border-y border-border/60 bg-card/20 py-20"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          index="skills"
          title="Skills & Technologies"
          description="Kemampuan yang sedang saya pelajari dan kembangkan. Level ditampilkan secara jujur sesuai progres belajar saya."
        />

        <div className="mt-12 space-y-10">
          {skillCategories.map((cat) => (
            <div key={cat.category}>
              <div className="mb-4 flex items-center gap-3">
                <h3 className="font-mono text-sm uppercase tracking-widest text-foreground">
                  {cat.category}
                </h3>
                <span className="h-px flex-1 bg-border/70" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cat.skills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} index={counter++} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
