import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { CheckCircle2, Upload } from 'lucide-react'

export default function CareerApplication({ role }: { role?: string }) {
  const [done, setDone] = useState(false)
  const [fileName, setFileName] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setDone(true)
    event.currentTarget.reset()
  }
  if (done) return <div className="success-panel"><CheckCircle2 size={28} /><h3>Application preview complete.</h3><p>This demo does not upload or send your application to UYVO.</p><button className="text-button" onClick={() => setDone(false)}>Start again ↗</button></div>
  return <form className="contact-form application-form" onSubmit={submit}>
    <div className="form-grid"><label>Full name<input required minLength={2} autoComplete="name" placeholder="Your name" /></label><label>Email address<input required type="email" autoComplete="email" placeholder="you@example.com" /></label></div>
    <label>Role of interest<select defaultValue={role || ''} required><option value="" disabled>Select a role</option><option>Senior Product Designer</option><option>Frontend Engineer</option><option>AI / ML Engineer</option></select></label>
    <label className="upload-field"><span>Resume <span className="optional">(PDF, DOC, or DOCX)</span></span><input ref={fileRef} type="file" accept=".pdf,.doc,.docx" required onChange={event => setFileName(event.currentTarget.files?.[0]?.name || '')} /><span className="upload-button"><Upload size={16} /> Choose a file</span><small>{fileName || 'Your file stays in this browser demo; nothing is uploaded.'}</small></label>
    <button className="button-link form-submit" type="submit">Preview application <span>↗</span></button>
  </form>
}
