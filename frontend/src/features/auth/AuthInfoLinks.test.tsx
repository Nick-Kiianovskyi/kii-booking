import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { AuthInfoLinks } from './AuthInfoLinks'

describe('AuthInfoLinks', () => {
  it('opens How it works with the image instead of text steps', async () => {
    const user = userEvent.setup()
    render(<AuthInfoLinks />)

    await user.click(screen.getByRole('button', { name: 'How it works' }))

    expect(await screen.findByRole('dialog')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'How it works' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /connect Google Calendar/i })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'If you are a Business' })).not.toBeInTheDocument()
    expect(screen.queryByText('Receive bookings automatically')).not.toBeInTheDocument()
  })

  it('opens Why KII Booking and closes with the close button', async () => {
    const user = userEvent.setup()
    render(<AuthInfoLinks />)

    await user.click(screen.getByRole('button', { name: 'Why KII Booking' }))
    expect(await screen.findByRole('dialog')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Why KII Booking' })).toBeInTheDocument()
    expect(screen.getByText('Google Calendar remains the source of truth')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('closes the modal with Escape', async () => {
    const user = userEvent.setup()
    render(<AuthInfoLinks />)

    await user.click(screen.getByRole('button', { name: 'How it works' }))
    expect(await screen.findByRole('dialog')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
