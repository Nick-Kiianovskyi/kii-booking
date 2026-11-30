import { CalendarCheck2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AuthInfoLinks } from './AuthInfoLinks'
import { SignupHero } from './SignupHero'

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
  showIntro = false,
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
  footer: React.ReactNode
  showIntro?: boolean
}) {
  return (
    <div className="flex min-h-dvh flex-col justify-center bg-canvas px-4 py-8">
      <div className="mx-auto w-full max-w-md">
        <div
          className={cn(
            'flex flex-col items-center text-center',
            showIntro ? 'mb-6' : 'mb-8',
          )}
        >
          {showIntro ? (
            <SignupHero />
          ) : (
            <>
              <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-card">
                <CalendarCheck2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                KII Booking
              </p>
            </>
          )}
          {showIntro && (
            <div className="mb-3">
              <AuthInfoLinks />
            </div>
          )}
          <h1
            className={cn(
              'font-bold leading-tight tracking-tight',
              showIntro ? 'text-[28px]' : 'mt-2 text-[32px]',
            )}
          >
            {title}
          </h1>
          {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
        </div>
        <div className="card">{children}</div>
        <div className="mt-6 text-center text-sm text-muted">{footer}</div>
      </div>
    </div>
  )
}
