import { useState } from 'react'
import { BottomSheet } from '@/components/ui/bottom-sheet'

const businessSteps = [
  'Register your business',
  'Connect Google Calendar',
  'Share your booking link',
  'Receive bookings automatically',
]

const clientSteps = [
  'Open your booking page',
  'See real-time availability',
  'Select a convenient time',
  'Receive instant confirmation',
  'Appointment appears in the business Google Calendar',
]

const whyItems = [
  'No CRM complexity',
  'Google Calendar remains the source of truth',
  'Share one link with your clients',
  'Simple setup in minutes',
  'Mobile-friendly booking experience',
  'Secure Google authentication',
]

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden="true" className="text-primary">
            •
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function AuthIntro() {
  const [openModal, setOpenModal] = useState<'how' | 'why' | null>(null)

  return (
    <div className="mt-3 w-full">
      <h2 className="text-sm font-medium text-ink">
        Appointment booking powered by your Google Calendar
      </h2>
      <p className="mt-1 text-xs text-muted">Let clients book available time slots.</p>

      <div className="mt-1 flex flex-wrap items-center justify-center text-xs text-primary">
        <button
          type="button"
          onClick={() => setOpenModal('how')}
          className="inline-flex min-h-touch items-center px-1 font-medium hover:underline"
        >
          How it works
        </button>
        <span aria-hidden="true" className="text-muted">
          •
        </span>
        <button
          type="button"
          onClick={() => setOpenModal('why')}
          className="inline-flex min-h-touch items-center px-1 font-medium hover:underline"
        >
          Why KII Booking
        </button>
      </div>

      <BottomSheet
        open={openModal === 'how'}
        onOpenChange={(open) => setOpenModal(open ? 'how' : null)}
        title="How it works"
      >
        <section>
          <h3 className="mb-2 text-sm font-semibold text-ink">If you are a Business</h3>
          <BulletList items={businessSteps} />
        </section>
        <section className="mt-4">
          <h3 className="mb-2 text-sm font-semibold text-ink">If you are a Client</h3>
          <BulletList items={clientSteps} />
        </section>
      </BottomSheet>

      <BottomSheet
        open={openModal === 'why'}
        onOpenChange={(open) => setOpenModal(open ? 'why' : null)}
        title="Why KII Booking"
      >
        <BulletList items={whyItems} />
      </BottomSheet>
    </div>
  )
}
