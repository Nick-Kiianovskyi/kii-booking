import { LegalPageLayout, LegalSection } from './LegalPageLayout'

export function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="Your data and privacy"
      title="Privacy Policy"
      description="This policy explains how KII Booking handles information when businesses and clients use the appointment booking service."
    >
      <LegalSection title="Information We Collect">
        <p>Depending on how you use KII Booking, the service may process information you provide, such as your name, email address, business details, booking details and scheduling preferences. Technical information needed to operate, protect and troubleshoot the service may also be processed.</p>
        <p>Please provide only information that is relevant to creating or managing an account or appointment.</p>
      </LegalSection>

      <LegalSection title="Google Authentication">
        <p>Users authenticate through Google OAuth. When you choose to connect Google, Google provides the authentication information needed to identify your account and complete the sign-in or connection flow. KII Booking does not ask you to provide your Google password directly to the service.</p>
      </LegalSection>

      <LegalSection title="Google Calendar Access">
        <p>If you connect Google Calendar, KII Booking requests the permissions needed for the calendar features you choose to use. Calendar access is used only to provide booking functionality, such as checking relevant availability and creating or managing appointment events as supported by the service.</p>
        <p>KII Booking does not use Google Calendar permissions to sell calendar information or for unrelated advertising. You can manage or revoke third-party access through your Google Account settings; revoking access may prevent calendar-dependent features from working.</p>
      </LegalSection>

      <LegalSection title="How We Use Information">
        <ul className="list-disc space-y-2 pl-5">
          <li>To create and maintain user accounts.</li>
          <li>To authenticate users and protect account access.</li>
          <li>To display availability and facilitate appointment booking.</li>
          <li>To communicate service-related information and respond to support requests.</li>
          <li>To maintain, troubleshoot and improve the reliability and security of KII Booking.</li>
          <li>To meet applicable legal obligations.</li>
        </ul>
        <p>KII Booking does not sell personal information.</p>
      </LegalSection>

      <LegalSection title="Data Storage">
        <p>Information is processed and stored as needed to operate the service, maintain accounts and support bookings. Access is limited to operational purposes. The exact information retained may depend on the features used and applicable legal requirements. This policy does not promise a specific storage location or retention period where one has not been published separately.</p>
      </LegalSection>

      <LegalSection title="Data Security">
        <p>Reasonable technical and organisational measures are used to protect information against unauthorised access, loss or misuse. No online service or method of transmission can be guaranteed to be completely secure.</p>
      </LegalSection>

      <LegalSection title="Account Deletion">
        <p>You may request deletion of your KII Booking account by emailing <a className="font-medium text-primary underline underline-offset-4" href="mailto:k.creideiki@gmail.com">k.creideiki@gmail.com</a>. Please send the request from the email address associated with your account and include enough information for us to identify it. We may retain limited information where required by law or needed to resolve outstanding security or legal matters.</p>
        <p>Removing KII Booking access from your Google Account is a separate action and may be completed through Google's account permissions settings.</p>
      </LegalSection>

      <LegalSection title="User Rights">
        <p>Subject to applicable law, you may have the right to request access to, correction of or deletion of personal information, or to object to or restrict certain processing. To make a request, contact us using the email below. We may need to verify your identity before responding.</p>
      </LegalSection>

      <LegalSection title="Third-Party Services">
        <p>KII Booking relies on third-party services, including Google services, to provide key functionality. Those providers process information under their own terms and privacy policies. Please review Google's privacy information and the permissions shown during the Google connection process.</p>
      </LegalSection>

      <LegalSection title="Contact Information">
        <p>For privacy questions or data requests, contact <a className="font-medium text-primary underline underline-offset-4" href="mailto:k.creideiki@gmail.com">k.creideiki@gmail.com</a>.</p>
      </LegalSection>
    </LegalPageLayout>
  )
}
