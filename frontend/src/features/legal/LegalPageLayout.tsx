import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PublicShell } from '@/components/layout/PublicShell'

type LegalPageLayoutProps = {
  title: string
  description: string
  eyebrow: string
  children: ReactNode
}

export function LegalPageLayout({ title, description, eyebrow, children }: LegalPageLayoutProps) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = `${title} | KII Booking`

    let descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const createdDescriptionTag = !descriptionTag
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta')
      descriptionTag.name = 'description'
      document.head.appendChild(descriptionTag)
    }
    const previousDescription = descriptionTag.content
    descriptionTag.content = description

    return () => {
      document.title = previousTitle
      if (descriptionTag) {
        if (createdDescriptionTag) descriptionTag.remove()
        else descriptionTag.content = previousDescription
      }
    }
  }, [title, description])

  return (
    <PublicShell>
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 border-b border-line pb-7 dark:border-slate-700 sm:mb-10 sm:pb-9">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
          <h1 className="text-3xl font-bold tracking-tight text-ink dark:text-slate-100 sm:text-4xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted dark:text-slate-300">{description}</p>
        </div>

        <div className="space-y-8 text-[15px] leading-7 text-ink dark:text-slate-200 sm:space-y-9 sm:text-base">
          {children}
        </div>

        <footer className="mt-12 border-t border-line pt-6 pb-4 dark:border-slate-700">
          <div className="flex flex-col gap-4 text-sm text-muted dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>Last updated: December 2026</p>
            <nav aria-label="Legal pages" className="flex flex-wrap gap-x-5 gap-y-2">
              <Link className="transition-colors hover:text-primary" to="/about">About</Link>
              <Link className="transition-colors hover:text-primary" to="/privacy">Privacy</Link>
              <Link className="transition-colors hover:text-primary" to="/terms">Terms</Link>
              <a className="transition-colors hover:text-primary" href="mailto:k.creideiki@gmail.com">Contact</a>
            </nav>
          </div>
        </footer>
      </div>
    </PublicShell>
  )
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={title.toLowerCase().replace(/[^a-z0-9]+/g, '-') }>
      <h2 id={title.toLowerCase().replace(/[^a-z0-9]+/g, '-')} className="mb-3 text-xl font-semibold tracking-tight text-ink dark:text-slate-100 sm:text-2xl">
        {title}
      </h2>
      <div className="space-y-3 text-muted dark:text-slate-300">{children}</div>
    </section>
  )
}
