// Supabase Edge Function — support_requests tablosuna yeni kayıt düştüğünde
// Database Webhook tarafından çağrılır ve destek ekibine e-posta gönderir.
// Kurulum adımları için ../../README.md dosyasına bakın.

type SupportRequest = {
  id: string
  created_at: string
  name: string
  email: string
  topic: string
  message: string
}

type WebhookPayload = {
  type: 'INSERT' | 'UPDATE' | 'DELETE'
  record: SupportRequest
}

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
const SUPPORT_EMAIL = Deno.env.get('SUPPORT_EMAIL')
const FROM_EMAIL = Deno.env.get('SUPPORT_FROM_EMAIL')

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

Deno.serve(async (request) => {
  if (request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 })
  }

  if (!RESEND_API_KEY || !SUPPORT_EMAIL || !FROM_EMAIL) {
    return new Response('Missing RESEND_API_KEY, SUPPORT_EMAIL or SUPPORT_FROM_EMAIL secret', { status: 500 })
  }

  const payload: WebhookPayload = await request.json()

  if (payload.type !== 'INSERT') {
    return new Response('Ignored', { status: 200 })
  }

  const { name, email, topic, message, created_at } = payload.record

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: SUPPORT_EMAIL,
      reply_to: email,
      subject: `[MeetPoint support] ${topic} — ${name}`,
      html: `
        <h2>New support request</h2>
        <p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
        <p><strong>Topic:</strong> ${escapeHtml(topic)}</p>
        <p><strong>Received:</strong> ${escapeHtml(created_at)}</p>
        <hr />
        <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
      `,
    }),
  })

  if (!response.ok) {
    const detail = await response.text()
    console.error('Resend request failed', response.status, detail)
    return new Response('Email delivery failed', { status: 502 })
  }

  return new Response('Sent', { status: 200 })
})
