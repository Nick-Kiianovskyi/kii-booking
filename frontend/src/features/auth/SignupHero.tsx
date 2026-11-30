import signupHero from '@/assets/signup-hero0.webp'

export function SignupHero() {
  return (
    <img
      src={signupHero}
      alt="Clients booking available time slots synced from Google Calendar"
      className="mx-auto mb-4 h-auto max-h-[180px] w-full object-contain"
    />
  )
}
