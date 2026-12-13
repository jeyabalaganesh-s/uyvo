import { useState } from 'react'
import type { FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    setError('')
    setSent(true)
    form.reset()
  }
  if (sent) return <div className="success-panel" role="status"><CheckCircle2 size={30} /><h3>Thanks for reaching out.</h3><p>This is a demo confirmation. No information has been sent to a server.</p><button className="text-button" onClick={() => setSent(false)}>Send another message <span>↗</span></button></div>
  return <form className="contact-form" onSubmit={submit} onInvalid={() => setError('Please complete the required fields with valid information.')} noValidate>
    <div className="form-grid"><label>Your name<input name="name" autoComplete="name" required minLength={2} placeholder="Jane Smith" /></label><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="jane@company.com" /></label></div>
    <div className="form-grid"><label>Company <span className="optional">(optional)</span><input name="company" autoComplete="organization" placeholder="Your company" /></label><label>What can we help with?<select name="subject" required defaultValue=""><option value="" disabled>Select a topic</option><option>Software development</option><option>Artificial intelligence</option><option>SaaS platforms</option><option>Something else</option></select></label></div>
    <label>Your message<textarea name="message" rows={4} required minLength={10} placeholder="Tell us a little about what you have in mind..." /></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="button-link form-submit" type="submit">Send your message <span>↗</span></button>
  </form>
}
