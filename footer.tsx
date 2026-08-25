import { GithubIcon, InstagramIcon } from '@/components/brand-icons'
import { profile } from '@/lib/portfolio-data'
import { Mail, MessageCircle } from 'lucide-react'

const socials = [
  { label: 'GitHub', href: profile.githubLink, icon: GithubIcon },
  { label: 'Instagram', href: profile.instagramLink, icon: InstagramIcon },
  { label: 'WhatsApp', href: profile.whatsappLink, icon: MessageCircle },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
]

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center lg:px-8">
        <a href="#home" className="space-y-1">
          <p className="text-lg font-semibold">{profile.fullName}</p>
          <p className="font-mono text-xs text-muted-foreground">
            {profile.role}
          </p>
        </a>

        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="flex size-10 items-center justify-center rounded-lg border border-border/70 bg-card/50 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <s.icon className="size-4.5" />
            </a>
          ))}
        </div>

        <p className="text-xs text-muted-foreground">
          © 2026 {profile.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
