import { motion } from 'framer-motion'
import { ArrowUpRight, BrainCircuit, Code2, Layers3, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '../components/Buttons'

const data = [
  { id: '01', title: 'Software Development', icon: Code2, desc: 'Scalable and reliable software applications, thoughtfully engineered around your users and your business.', tags: ['Web applications', 'Product engineering', 'Modernisation'] },
  { id: '02', title: 'Artificial Intelligence', icon: BrainCircuit, desc: 'AI agents, intelligent automation and data-driven solutions that make work more capable and connected.', tags: ['AI product strategy', 'Intelligent agents', 'Applied machine learning'] },
  { id: '03', title: 'SaaS Platforms', icon: Layers3, desc: 'Cloud-based products that simplify business operations and bring people, processes and information together.', tags: ['Cloud-native platforms', 'Product development', 'Platform evolution'] },
  { id: '04', title: 'Digital Innovation', icon: Sparkles, desc: 'Modern digital experiences built around real-world needs, where careful design meets purposeful technology.', tags: ['Experience design', 'Digital strategy', 'Emerging technology'] },
]
export default function Solutions() {
  return <main className="subpage">
    <section className="page-hero"><span className="eyebrow">OUR CAPABILITIES</span><h1>Engineering the next<br /><em>generation of technology.</em></h1><p>We help turn complex challenges into clear, capable digital solutions—with people at the centre of every decision.</p><span className="page-index">02 / SOLUTIONS</span></section>
    <section className="solutions-detail section-pad">{data.map(({ id, title, icon: Icon, desc, tags }) => <motion.article className="solution-detail-row" key={id} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .55 }}><div className="detail-number">{id}</div><div className="detail-icon"><Icon size={25} strokeWidth={1.3} /></div><div className="detail-copy"><span className="eyebrow">CAPABILITY {id}</span><h2>{title}</h2><p>{desc}</p><div className="tag-row">{tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><Link className="round-arrow" to="/contact" aria-label={`Talk to us about ${title}`}><ArrowUpRight size={19} /></Link></motion.article>)}</section>
    <section className="page-end-cta"><h2>Have a challenge in mind?</h2><ButtonLink to="/contact">Let’s find a way forward</ButtonLink></section>
  </main>
}
