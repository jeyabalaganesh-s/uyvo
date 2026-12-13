import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import ContactForm from '../components/ContactForm'

export default function Contact() {
  return <main className="subpage contact-page">
    <section className="contact-intro"><span className="eyebrow">LET’S START WITH A CONVERSATION</span><h1>Have an idea?<br /><em>Let’s build what’s next.</em></h1><p>Tell us what you’re thinking about. The early, half-formed ideas are welcome too.</p><span className="page-index">06 / CONTACT</span></section>
    <section className="contact-content section-pad"><div className="contact-details"><span className="eyebrow">SAY HELLO</span><a href="mailto:hello@uyvo.in"><Mail size={18} /> hello@uyvo.in <ArrowUpRight size={15} /></a><div className="contact-location"><MapPin size={18} /><span>Working globally<br />Rooted in India</span></div><div className="contact-aside-note"><span>GOOD THINGS START SOMEWHERE.</span><p>We’ll get back to you as soon as we can.</p><div className="contact-aside-symbol">u.</div></div></div><div className="form-column"><span className="eyebrow">TELL US A LITTLE MORE</span><ContactForm /></div></section>
  </main>
}
