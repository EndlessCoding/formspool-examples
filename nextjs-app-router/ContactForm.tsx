'use client'

import { useState, type FormEvent } from 'react'

const ENDPOINT = process.env.NEXT_PUBLIC_FORMSPOOL_URL || 'https://formspool.com/f/YOUR_FORM_ID'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    setErrorMessage('')

    const form = event.currentTarget
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      })
      const payload = await response.json().catch(() => ({}))
      if (response.ok) {
        form.reset()
        setStatus('sent')
        return
      }
      setStatus('error')
      setErrorMessage(payload.error || 'Please verify the required fields and try again.')
    } catch {
      setStatus('error')
      setErrorMessage('Network error. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      <input name="name" type="text" placeholder="Your name" required className="w-full rounded border px-3 py-2" />
      <input name="email" type="email" placeholder="you@company.com" required className="w-full rounded border px-3 py-2" />
      <textarea name="message" rows={4} placeholder="How can we help?" required className="w-full rounded border px-3 py-2" />
      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

      <button type="submit" disabled={status === 'sending'} className="rounded bg-black px-5 py-2.5 text-white">
        {status === 'sending' ? 'Sending...' : 'Send Message'}
      </button>

      {status === 'sent' && <p role="status">Message delivered. We will reply shortly.</p>}
      {status === 'error' && <p role="alert">{errorMessage}</p>}
    </form>
  )
}
