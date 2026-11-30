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
    <div
      className={cn(
        'flex min-h-dvh flex-col justify-center bg-canvas px-4',
        showIntro ? 'py-6' : 'py-8',
      )}
    >
      <div className="mx-auto w-full max-w-md">
        <div
          className={cn(
            'flex flex-col items-center text-center',
            showIntro ? 'mb-4' : 'mb-8',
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
              showIntro
                ? 'sr-only'
                : 'mt-2 text-[32px] font-bold leading-tight tracking-tight',
            )}
          >
            {title}
          </h1>
          {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
        </div>
        <div className={cn('card', showIntro && 'p-4 sm:p-5')}>{children}</div>
        <div
          className={cn(
            'text-center text-sm text-muted',
            showIntro ? 'mt-4' : 'mt-6',
          )}
        >
          {footer}
        </div>
      </div>
    </div>
  )
}
