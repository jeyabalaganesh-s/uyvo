import { motion } from 'framer-motion'
import { ArrowUpRight, Compass, Lightbulb, Orbit } from 'lucide-react'
import { ButtonLink } from '../components/Buttons'
import { SectionHeading } from '../components/SectionHeading'

const values = [
  { icon: Lightbulb, number: '01', title: 'Innovation', text: 'We stay curious, challenge assumptions and look for the better way forward.' },
  { icon: Compass, number: '02', title: 'Intelligence', text: 'We make technology thoughtful—useful, responsible and made for people.' },
  { icon: Orbit, number: '03', title: 'Evolution', text: 'We embrace change and build the foundations to keep moving with it.' },
]
export default function About() {
  return <main className="subpage">
    <section className="page-hero about-hero"><span className="eyebrow">A DIFFERENT KIND OF TECHNOLOGY COMPANY</span><h1>Better technology.<br /><em>More possibility.</em></h1><p>We bring engineering, creativity and intelligent technologies together to make ideas useful in the real world.</p><span className="page-index">01 / ABOUT UYVO</span></section>
    <section className="about-story section-pad"><div className="story-label"><span className="eyebrow">WHY WE EXIST</span><div className="story-big-letter">u.</div></div><div><h2>Technology is only as good as the difference it makes.</h2><p>UYVO is an emerging technology company focused on creating meaningful digital innovation. We partner with people and organisations who see a better way forward—and help them make it real.</p><p>From software and AI to connected platforms, our work is grounded in clear thinking, craft and a belief that progress should feel human.</p><ButtonLink to="/contact" secondary>Start a conversation</ButtonLink></div></section>
    <section className="values-section section-pad"><SectionHeading eyebrow="WHAT GUIDES US" title="The principles behind the progress." /><div className="values-grid">{values.map(({ icon: Icon, number, title, text }, i) => <motion.article className="value-card" key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }}><span>{number}</span><Icon size={25} strokeWidth={1.4} /><h3>{title}</h3><p>{text}</p><ArrowUpRight size={17} /></motion.article>)}</div></section>
    <section className="manifesto"><span className="eyebrow">OUR POINT OF VIEW</span><p>“The most meaningful innovations don’t just change how things work.<br /><em>They change what feels possible.”</em></p><span>— UYVO</span></section>
    <section className="page-end-cta"><h2>Let’s move a good idea forward.</h2><ButtonLink to="/contact">Talk to our team</ButtonLink></section>
  </main>
}
