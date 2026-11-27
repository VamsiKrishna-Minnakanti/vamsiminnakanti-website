const MAX_BODY_BYTES = 16384;

function json(data, status = 200, headers = {}) {
  return Response.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
  });
}

async function readBody(request) {
  const reader = request.body?.getReader();
  if (!reader) return '';
  const decoder = new TextDecoder();
  let bytes = 0;
  let body = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) return body + decoder.decode();
    bytes += value.byteLength;
    if (bytes > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    body += decoder.decode(value, { stream: true });
  }
}

export async function handleContact(request, env) {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed.' }, 405, { Allow: 'POST' });
  }
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) {
    return json({ error: 'Invalid request origin.' }, 403);
  }
  const contentType = request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') {
    return json({ error: 'Send an application/json request.' }, 415);
  }

  let submission;
  try {
    const body = await readBody(request);
    if (body === null) return json({ error: 'Message is too large.' }, 413);
    submission = JSON.parse(body);
  } catch {
    return json({ error: 'Invalid JSON.' }, 400);
  }

  if (submission?.website) return json({ ok: true });
  const name = typeof submission?.name === 'string' ? submission.name.trim() : '';
  const email = typeof submission?.email === 'string' ? submission.email.trim() : '';
  const message = typeof submission?.message === 'string' ? submission.message.trim() : '';
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || name.length > 100 || !validEmail || email.length > 254 ||
      !message || message.length > 3000) {
    return json({ error: 'Enter a valid name, email, and message (up to 3,000 characters).' }, 400);
  }
  if (!env.RESEND_API_KEY || !env.CONTACT_FROM_EMAIL || !env.CONTACT_TO_EMAIL) {
    return json({ error: 'The contact form is unavailable. Please reach out on LinkedIn.' }, 503);
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL,
        to: [env.CONTACT_TO_EMAIL],
        reply_to: email,
        subject: 'New portfolio inquiry',
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return json({ ok: true });

    const details = await response.json().catch(() => null);
    const code = typeof details?.name === 'string' && /^[a-z][a-z0-9_]{0,63}$/.test(details.name)
      ? details.name
      : 'unknown';
    console.error('Contact email rejected by Resend', { status: response.status, code });
  } catch (error) {
    const kind = error?.name === 'TimeoutError' ? 'timeout' : 'request_failed';
    console.error('Contact email request to Resend failed', { kind });
  }
  return json({ error: 'Could not send your message. Please try again or reach out on LinkedIn.' }, 502);
}
