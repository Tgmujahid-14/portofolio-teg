'use client'

import { GithubIcon, InstagramIcon } from '@/components/brand-icons'
import { SectionHeading } from '@/components/section-heading'
import { Button } from '@/components/ui/button'
import { profile } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react'
import { useState } from 'react'

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

const initial: FormState = { name: '', email: '', subject: '', message: '' }

const socials = [
  {
    label: 'WhatsApp',
    value: profile.whatsapp,
    href: profile.whatsappLink,
    icon: MessageCircle,
  },
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  {
    label: 'Instagram',
    value: profile.instagram,
    href: profile.instagramLink,
    icon: InstagramIcon,
  },
  { label: 'GitHub', value: profile.github, href: profile.githubLink, icon: GithubIcon },
]

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {}
  if (!values.name.trim()) errors.name = 'Nama wajib diisi.'
  if (!values.email.trim()) {
    errors.email = 'Email wajib diisi.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Format email tidak valid.'
  }
  if (!values.subject.trim()) errors.subject = 'Subjek wajib diisi.'
  if (!values.message.trim()) {
    errors.message = 'Pesan wajib diisi.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Pesan minimal 10 karakter.'
  }
  return errors
}

const fieldClass =
  'w-full rounded-lg border border-border bg-background/60 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-3 focus:ring-primary/20'

export function Contact() {
  const [values, setValues] = useState<FormState>(initial)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  function update(field: keyof FormState, value: string) {
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    // Opens the user's email client with the message pre-filled.
    const body = `Nama: ${values.name}%0AEmail: ${values.email}%0A%0A${encodeURIComponent(
      values.message,
    )}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      values.subject,
    )}&body=${body}`

    setSubmitted(true)
    setValues(initial)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 border-t border-border/60 bg-card/20 py-20"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          index="contact"
          title="Let's Work Together"
          description="Jika kamu ingin berdiskusi tentang project, pekerjaan, atau kesempatan di bidang IT, silakan hubungi saya."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <form
            onSubmit={onSubmit}
            noValidate
            className="glass space-y-4 rounded-2xl border border-border/70 p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={values.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="Tegar"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={fieldClass}
                />
                {errors.name ? (
                  <p id="name-error" className="text-xs text-destructive">
                    {errors.name}
                  </p>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="email@example.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={fieldClass}
                />
                {errors.email ? (
                  <p id="email-error" className="text-xs text-destructive">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="subject" className="text-sm font-medium">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                value={values.subject}
                onChange={(e) => update('subject', e.target.value)}
                placeholder="Topik pesan"
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
                className={fieldClass}
              />
              {errors.subject ? (
                <p id="subject-error" className="text-xs text-destructive">
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={values.message}
                onChange={(e) => update('message', e.target.value)}
                placeholder="Tulis pesan kamu di sini..."
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={cn(fieldClass, 'resize-none')}
              />
              {errors.message ? (
                <p id="message-error" className="text-xs text-destructive">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <Button type="submit" className="h-11 w-full gap-2 text-sm sm:w-auto sm:px-6">
              <Send className="size-4" />
              Send Message
            </Button>

            {submitted ? (
              <p
                role="status"
                className="flex items-center gap-2 text-sm text-primary"
              >
                <CheckCircle2 className="size-4" />
                Terima kasih! Membuka aplikasi email kamu...
              </p>
            ) : null}
          </form>

          <div className="flex flex-col gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-border/70 bg-card/50 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40"
              >
                <span className="flex size-11 items-center justify-center rounded-lg border border-border/70 bg-background/60 text-primary transition-colors group-hover:bg-primary/10">
                  <s.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium">{s.label}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {s.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
