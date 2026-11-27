'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');

  async function submitMessage(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setStatus('Sending…');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setStatus(result.error || 'Could not send your message.');
        return;
      }
      form.reset();
      setStatus('Thanks. Your message was sent.');
    } catch {
      setStatus('Could not send your message. Please try again or reach out on LinkedIn.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" action="/api/contact" method="post" onSubmit={submitMessage}>
      <label htmlFor="contact-name">Name</label>
      <input id="contact-name" name="name" autoComplete="name" maxLength={100} required />
      <label htmlFor="contact-email">Email</label>
      <input id="contact-email" type="email" name="email" autoComplete="email" maxLength={254} required />
      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" name="message" rows={5} maxLength={3000} required />
      <div hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="button" type="submit" disabled={sending}>Send message</button>
      <div role="status">{status}</div>
    </form>
  );
}
