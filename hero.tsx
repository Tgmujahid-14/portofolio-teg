import { buttonVariants } from '@/components/ui/button'
import { profile } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'
import { ArrowRight, Mail, MapPin } from 'lucide-react'

const techBadges = ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL']

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Background grid + glow */}
      <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:px-8">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Open to PKL / Internship
          </span>

          <div className="space-y-3">
            <p className="font-mono text-sm text-primary">
              Hi, I&apos;m {profile.fullName}
            </p>
            <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              RPL/PPLG Student &{' '}
              <span className="text-gradient">Aspiring Web Developer</span>
            </h1>
          </div>

          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
            {profile.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4 text-primary" />
              {profile.location}
            </span>
            <span className="text-border">|</span>
            <span className="font-mono text-xs">{profile.major}</span>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="#projects"
              className={cn(
                buttonVariants({ variant: 'default' }),
                'h-11 gap-2 px-5 text-sm',
              )}
            >
              View My Projects
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'h-11 gap-2 px-5 text-sm',
              )}
            >
              <Mail className="size-4" />
              Contact Me
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {techBadges.map((t) => (
              <span
                key={t}
                className="rounded-md border border-border/60 bg-card/50 px-2.5 py-1 font-mono text-xs text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Portrait card */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/20 via-transparent to-primary/10 blur-2xl" />
          <div className="glass relative overflow-hidden rounded-2xl border border-border/70 p-2 shadow-2xl">
            <div className="flex items-center gap-1.5 px-2 py-2">
              <span className="size-3 rounded-full bg-destructive/70" />
              <span className="size-3 rounded-full bg-primary/50" />
              <span className="size-3 rounded-full bg-muted-foreground/40" />
              <span className="ml-2 font-mono text-xs text-muted-foreground">
                profile.tsx
              </span>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.avatar || '/placeholder.svg'}
                alt={`Portrait of ${profile.fullName}`}
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            </div>
          </div>

          {/* Floating code card */}
          <div className="glass absolute -bottom-5 -left-5 hidden rounded-xl border border-border/70 p-3 font-mono text-xs shadow-xl sm:block">
            <p className="text-muted-foreground">
              <span className="text-primary">const</span> role ={' '}
              <span className="text-foreground">&apos;webdev&apos;</span>
            </p>
            <p className="text-muted-foreground">
              <span className="text-primary">while</span>(learning) build()
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
