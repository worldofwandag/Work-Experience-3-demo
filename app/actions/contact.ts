'use server'

import { sendContactMessage } from '@/lib/calico-api'

export type ContactResult = {
  ok: boolean
  error?: string
}

export async function sendMessage(_previous: ContactResult | null, formData: FormData): Promise<ContactResult> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (!name || !email || !message) {
    return { ok: false, error: 'Please fill in your name, email and message.' }
  }

  try {
    await sendContactMessage({ name, email, message })
    return { ok: true }
  } catch (error) {
    console.error(error)
    return { ok: false, error: "We couldn't send your message. Please try again, or email hello@calicomedia.co." }
  }
}
