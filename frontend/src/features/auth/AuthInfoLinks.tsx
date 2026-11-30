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

const linkClassName =
  "relative text-[11px] font-medium text-primary hover:underline after:absolute after:-inset-y-4 after:inset-x-0 after:content-['']"

const highlightedLinkClassName =
  "relative rounded bg-warning/25 px-1.5 text-[11px] font-semibold text-ink hover:bg-warning/40 after:absolute after:-inset-y-4 after:inset-x-0 after:content-['']"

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

export function AuthInfoLinks() {
  const [openModal, setOpenModal] = useState<'how' | 'why' | null>(null)

  return (
    <>
      <div className="flex flex-wrap items-center justify-center text-[11px] text-primary">
        <button
          type="button"
          onClick={() => setOpenModal('how')}
          className={highlightedLinkClassName}
        >
          How it works
        </button>
        <span aria-hidden="true" className="px-2 text-muted">
          •
        </span>
        <button type="button" onClick={() => setOpenModal('why')} className={linkClassName}>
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
    </>
  )
}
