import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { friendlyMessage } from '@/lib/api'
import { AuthLayout } from './AuthLayout'
import { useAuth } from './useAuth'

export function SignUpPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError('')
    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    setSubmitting(true)
    try {
      await register({ name: name.trim(), email: email.trim(), password })
      navigate('/dashboard', { replace: true })
    } catch (cause) {
      setError(friendlyMessage(cause))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      showIntro
      footer={
        <>
          <p>
            Already have an account?{' '}
            <Link className="font-semibold text-primary hover:underline" to="/signin">
              Sign in
            </Link>
          </p>
          <nav
            aria-label="Legal pages"
            className="mt-3 flex flex-wrap items-center justify-center gap-x-2 text-xs text-muted"
          >
            <Link className="inline-flex min-h-touch items-center px-1 hover:text-primary hover:underline" to="/about">
              About
            </Link>
            <span aria-hidden="true">•</span>
            <Link className="inline-flex min-h-touch items-center px-1 hover:text-primary hover:underline" to="/privacy">
              Privacy
            </Link>
            <span aria-hidden="true">•</span>
            <Link className="inline-flex min-h-touch items-center px-1 hover:text-primary hover:underline" to="/terms">
              Terms
            </Link>
          </nav>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        {error && <Alert tone="error">{error}</Alert>}
        <div>
          <Label className="mb-1" htmlFor="name">Business name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="organization"
            placeholder="Nikolay Barber"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div>
          <Label className="mb-1" htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div>
          <Label className="mb-1" htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            required
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        <Button type="submit" loading={submitting}>
          Create Account
        </Button>
      </form>
    </AuthLayout>
  )
}
