import { LegalPageLayout, LegalSection } from './LegalPageLayout'

export function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Please read before using the service"
      title="Terms of Service"
      description="These terms govern access to and use of KII Booking. By using the service, you agree to these terms."
    >
      <LegalSection title="Acceptance of Terms">
        <p>By accessing or using KII Booking, you agree to these Terms of Service and any applicable laws. If you do not agree, do not use the service.</p>
      </LegalSection>

      <LegalSection title="Description of Service">
        <p>KII Booking is an appointment booking platform that connects business availability and client bookings with Google Calendar. Business owners can connect a calendar, configure availability and share a booking link. Clients can use that link to view available time slots and create appointments.</p>
      </LegalSection>

      <LegalSection title="User Accounts">
        <p>You must provide accurate information when creating or using an account and keep your sign-in credentials and connected accounts secure. You are responsible for activity carried out through your account, except to the extent that applicable law provides otherwise.</p>
      </LegalSection>

      <LegalSection title="Google Account Connection">
        <p>Some features require you to connect a Google Account and authorise access to Google Calendar. Your use of Google services is also subject to Google's applicable terms and policies. You may revoke KII Booking's access through your Google Account settings, but calendar-dependent features may then become unavailable.</p>
      </LegalSection>

      <LegalSection title="User Responsibilities">
        <ul className="list-disc space-y-2 pl-5">
          <li>Provide accurate account, business and booking information.</li>
          <li>Use the service lawfully and do not interfere with its operation or security.</li>
          <li>Business owners are responsible for the accuracy of their calendar settings, availability, time zone and appointment details.</li>
          <li>Business owners should keep their connected Google Calendar up to date and review bookings as appropriate.</li>
          <li>Clients are responsible for checking the appointment details they submit.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Availability and Scheduling">
        <p>KII Booking uses connected Google Calendar information to support availability checks and appointment scheduling. <strong className="font-semibold text-ink dark:text-slate-100">Google Calendar remains the authoritative scheduling source.</strong> Users are responsible for maintaining accurate calendar entries and settings.</p>
        <p>Displayed availability may be affected by calendar permissions, synchronisation, connectivity, time-zone settings or changes made in Google Calendar. A displayed time should not be treated as a guarantee until the booking process confirms the appointment.</p>
      </LegalSection>

      <LegalSection title="Service Availability Disclaimer">
        <p>KII Booking is provided on an <strong className="font-semibold text-ink dark:text-slate-100">“as is” and “as available”</strong> basis. We do not guarantee uninterrupted, error-free or continuously available operation, or that every booking attempt will be successful. The service depends in part on third-party systems, including Google, which are outside our control.</p>
      </LegalSection>

      <LegalSection title="Limitation of Liability">
        <p>To the maximum extent permitted by applicable law, KII Booking and its operators are not liable for indirect, incidental, special or consequential loss, loss of data, missed appointments or business interruption arising from use of or inability to use the service. Nothing in these terms excludes liability that cannot lawfully be excluded.</p>
      </LegalSection>

      <LegalSection title="Changes to the Service">
        <p>The service may change over time. We may add, modify, suspend or discontinue features to maintain or improve KII Booking, address security or operational needs, or respond to changes in third-party services. We will make reasonable efforts to communicate material changes where appropriate.</p>
      </LegalSection>

      <LegalSection title="Termination">
        <p>You may stop using KII Booking at any time and request account deletion using the contact information below. We may suspend or terminate access where reasonably necessary to protect the service or users, address misuse, comply with law or enforce these terms.</p>
      </LegalSection>

      <LegalSection title="Contact Information">
        <p>If you have questions about these terms, contact <a className="font-medium text-primary underline underline-offset-4" href="mailto:k.creideiki@gmail.com">k.creideiki@gmail.com</a>.</p>
      </LegalSection>
    </LegalPageLayout>
  )
}
