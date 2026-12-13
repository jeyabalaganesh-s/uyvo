import { useMemo, useState } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { roles } from '../data/content'
import CareerApplication from '../components/CareerApplication'
import { SectionHeading } from '../components/SectionHeading'

const departments = ['All teams', ...Array.from(new Set(roles.map(role => role.department)))]
export default function Careers() {
  const [filter, setFilter] = useState('All teams')
  const [selected, setSelected] = useState(roles[0])
  const filtered = useMemo(() => filter === 'All teams' ? roles : roles.filter(role => role.department === filter), [filter])
  function chooseFilter(department: string) {
    setFilter(department)
    const nextRoles = department === 'All teams' ? roles : roles.filter(role => role.department === department)
    if (nextRoles.length) setSelected(nextRoles[0])
  }
  return <main className="subpage">
    <section className="page-hero careers-hero"><span className="eyebrow">MAKE WHAT MATTERS</span><h1>Bring your curiosity.<br /><em>Build what’s next.</em></h1><p>We’re building a company for people who care about the details, enjoy the hard questions and believe technology can make a difference.</p><span className="page-index">04 / CAREERS</span></section>
    <section className="careers-intro section-pad"><SectionHeading eyebrow="A PLACE TO DO YOUR BEST WORK" title="Good work starts with good people." description="We’re growing a thoughtful, multidisciplinary team. Bring your perspective, keep learning and help shape a more considered kind of technology company." /><div className="career-note"><span>HOW WE WORK</span><p>Small teams. Big questions. Space to do meaningful work.</p></div></section>
    <section className="jobs-section section-pad" id="openings"><SectionHeading eyebrow="OPEN OPPORTUNITIES" title="Find your place in the work." /><div className="filter-row" role="group" aria-label="Filter jobs by department">{departments.map(dep => <button key={dep} className={filter === dep ? 'filter-chip active' : 'filter-chip'} onClick={() => chooseFilter(dep)}>{dep}</button>)}</div>
      <div className="jobs-layout"><div className="job-list">{filtered.length ? filtered.map(role => <button key={role.title} className={`job-card${selected?.title === role.title ? ' selected' : ''}`} onClick={() => setSelected(role)}><span className="job-department">{role.department}</span><b>{role.title}</b><span className="job-meta"><MapPin size={14} />{role.location} <i />{role.type}</span><ArrowUpRight size={17} /></button>) : <p>No roles in this department right now.</p>}</div>
        {selected && filtered.some(role => role.title === selected.title) && <motion.div className="job-detail" key={selected.title} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}><span className="eyebrow">{selected.department} / {selected.type}</span><h3>{selected.title}</h3><span className="job-meta"><MapPin size={14} />{selected.location}</span><p>{selected.description}</p><a className="text-button" href="#apply">Apply for this role <span>↘</span></a></motion.div>}
      </div>
    </section>
    <section className="application-section section-pad" id="apply"><div><span className="eyebrow">YOUR NEXT CHAPTER</span><h2>Tell us what<br /><em>you could bring.</em></h2><p>Share a little about yourself and the role that interests you. This is a frontend demo application only; your details and resume remain in your browser and are not transmitted.</p></div><CareerApplication role={selected?.title} /></section>
  </main>
}
