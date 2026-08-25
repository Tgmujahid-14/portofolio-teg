import { GithubIcon } from '@/components/brand-icons'
import { ScrollReveal } from '@/components/scroll-reveal'
import { SectionHeading } from '@/components/section-heading'
import { buttonVariants } from '@/components/ui/button'
import { projects, profile, type Project } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'
import { ArrowUpRight, ExternalLink } from 'lucide-react'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <ScrollReveal
      delay={index * 90}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/50 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl"
    >
      <div className="relative aspect-video overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image || '/placeholder.svg'}
          alt={`${project.title} preview`}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
        {project.isPlaceholder ? (
          <span className="absolute left-3 top-3 rounded-full border border-border/70 bg-background/80 px-2.5 py-0.5 font-mono text-[0.7rem] text-muted-foreground backdrop-blur">
            placeholder
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="space-y-2">
          <h3 className="flex items-center gap-1.5 text-lg font-semibold">
            {project.title}
            <ArrowUpRight className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border/60 bg-background/50 px-2 py-0.5 font-mono text-[0.7rem] text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex gap-2 pt-2">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'gap-1.5')}
            aria-label={`${project.title} source code on GitHub`}
          >
            <GithubIcon className="size-3.5" />
            Code
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: 'default', size: 'sm' }), 'gap-1.5')}
            aria-label={`${project.title} live demo`}
          >
            <ExternalLink className="size-3.5" />
            Live Demo
          </a>
        </div>
      </div>
    </ScrollReveal>
  )
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 lg:px-8">
      <SectionHeading
        index="projects"
        title="Featured Projects"
        description="Beberapa proyek yang menunjukkan kemampuan saya. Proyek berlabel “placeholder” dapat Anda ganti dengan karya asli."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href={profile.githubLink}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: 'outline' }), 'h-11 gap-2 px-5')}
        >
          <GithubIcon className="size-4" />
          View All Projects
        </a>
      </div>
    </section>
  )
}
