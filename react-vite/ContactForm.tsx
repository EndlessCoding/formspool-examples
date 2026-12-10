import { useState, type FormEvent } from 'react'

// Configure in .env.local as: VITE_FORMSPOOL_URL=https://formspool.com/f/YOUR_FORM_ID
const FORMSPOOL_URL = import.meta.env.VITE_FORMSPOOL_URL || 'https://formspool.com/f/YOUR_FORM_ID'

type FieldError = { field?: string; message?: string }

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    setMessage('')
    setFieldErrors({})

    const form = event.currentTarget
    try {
      const response = await fetch(FORMSPOOL_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      })
      const payload = await response.json().catch(() => ({}))

      if (response.ok) {
        form.reset()
        setStatus('sent')
        setMessage('Thanks! Your message has been sent.')
        return
      }

      const nextErrors: Record<string, string> = {}
      if (Array.isArray(payload.errors)) {
        for (const err of payload.errors as FieldError[]) {
          if (err.field && err.message) nextErrors[err.field] = err.message
        }
      }
      setFieldErrors(nextErrors)
      setStatus('error')
      setMessage(payload.error || 'Please check the highlighted fields and try again.')
    } catch {
      setStatus('error')
      setMessage('Network error. Please retry in a moment.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium">Name</label>
        <input id="name" name="name" type="text" required className="mt-1 w-full rounded border px-3 py-2" />
        {fieldErrors.name && <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium">Email</label>
        <input id="email" name="email" type="email" required className="mt-1 w-full rounded border px-3 py-2" />
        {fieldErrors.email && <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium">Message</label>
        <textarea id="message" name="message" rows={4} required className="mt-1 w-full rounded border px-3 py-2" />
        {fieldErrors.message && <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>}
      </div>

      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

      <button type="submit" disabled={status === 'sending'} className="rounded bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
        {status === 'sending' ? 'Sending...' : 'Send Message'}
      </button>

      {status === 'sent' && <p role="status" className="text-sm text-emerald-700">{message}</p>}
      {status === 'error' && <p role="alert" className="text-sm text-red-600">{message}</p>}
    </form>
  )
}
