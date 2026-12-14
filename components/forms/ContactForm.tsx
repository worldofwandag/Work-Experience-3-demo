'use client'

import { useActionState } from 'react'
import { sendMessage } from '@/app/actions/contact'

export default function ContactForm() {
  const [result, formAction, isPending] = useActionState(sendMessage, null)

  return (
    <form className="form" action={formAction}>
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" type="text" required />

      <label htmlFor="email">Email address</label>
      <input id="email" name="email" type="email" required />

      <label htmlFor="message">How can we help?</label>
      <textarea id="message" name="message" required />

      <button className="btn" type="submit" disabled={isPending}>
        {isPending ? 'Sending…' : 'Send message'}
      </button>

      {result?.ok && (
        <p className="form-status form-status--success" role="status">
          Thanks, we&rsquo;ll be in touch within one business day.
        </p>
      )}
      {result && !result.ok && (
        <p className="form-status form-status--error" role="alert">
          {result.error}
        </p>
      )}
    </form>
  )
}
