import { LegalPageLayout, LegalSection } from './LegalPageLayout'

const features = [
  'Simple setup for businesses',
  'Google Calendar integration',
  'No CRM complexity',
  'Google-powered authentication',
  'Mobile-friendly booking experience',
  'Fast appointment scheduling',
]

export function AboutPage() {
  return (
    <LegalPageLayout
      eyebrow="About KII Booking"
      title="Appointments, made simpler."
      description="KII Booking helps businesses share their availability and lets clients book appointments online, with Google Calendar at the centre of the scheduling process."
    >
      <LegalSection title="Overview">
        <p>KII Booking is an appointment booking platform powered by Google Calendar. It gives business owners a straightforward way to make appointment times available online and gives clients a convenient way to choose a time that works for them.</p>
        <p>Rather than introducing a separate, complicated calendar or customer-management system, KII Booking connects the booking experience to the calendar a business already uses.</p>
        <ul className="grid gap-3 pt-2 sm:grid-cols-2">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 rounded-xl border border-line bg-surface p-3.5 text-sm text-ink shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </LegalSection>

      <LegalSection title="How It Works">
        <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-primary">
          <li>A business owner creates a KII Booking account and connects a Google account.</li>
          <li>The owner configures the days and times when appointments may be offered.</li>
          <li>KII Booking provides a shareable booking link for clients.</li>
          <li>Clients open the link, review available time slots and submit an appointment request.</li>
          <li>The appointment is reflected in the connected Google Calendar, which remains the authoritative scheduling source.</li>
        </ol>
      </LegalSection>

      <LegalSection title="For Business Owners">
        <p>KII Booking helps businesses make appointment scheduling available beyond phone calls and back-and-forth messages. Owners can share one booking link, define their availability and keep using Google Calendar as the place to manage their schedule.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Reduce the time spent coordinating appointment times.</li>
          <li>Let clients see available slots before contacting the business.</li>
          <li>Keep scheduling connected to an existing Google Calendar workflow.</li>
          <li>Avoid the overhead of adopting a full CRM just to accept appointments.</li>
        </ul>
      </LegalSection>

      <LegalSection title="For Clients">
        <p>Clients can use a business's booking link from a phone, tablet or computer, check the available times and choose a suitable appointment without needing to coordinate availability manually.</p>
      </LegalSection>

      <LegalSection title="Why KII Booking">
        <p>Scheduling should be clear for both sides. KII Booking focuses on the essential steps: a business sets its availability, shares a link and receives appointments through a workflow connected to its calendar.</p>
        <p><strong className="font-semibold text-ink dark:text-slate-100">Google Calendar remains the source of truth.</strong> KII Booking uses calendar information to support booking functionality; it is not intended to replace the business's authoritative calendar with a competing schedule.</p>
      </LegalSection>

      <LegalSection title="Contact Information">
        <p>Questions, feedback or support requests are welcome at <a className="font-medium text-primary underline underline-offset-4" href="mailto:k.creideiki@gmail.com">k.creideiki@gmail.com</a>.</p>
      </LegalSection>
    </LegalPageLayout>
  )
}
