import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Boxes, BrainCircuit, Code2, Globe2, Layers3, MoveUpRight, PackageCheck, Sparkles, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '../components/Buttons'
import { SectionHeading } from '../components/SectionHeading'
import { products } from '../data/content'

const solutions = [
  { title: 'Software Development', copy: 'Scalable, reliable software made for the way your business works.', icon: Code2, id: '01' },
  { title: 'Artificial Intelligence', copy: 'Intelligent systems that turn data and possibility into progress.', icon: BrainCircuit, id: '02' },
  { title: 'SaaS Platforms', copy: 'Cloud-based products that make complex work feel effortless.', icon: Layers3, id: '03' },
  { title: 'Digital Innovation', copy: 'Useful digital experiences rooted in real-world needs.', icon: Boxes, id: '04' },
]

const steps = [['01', 'Discover', 'We listen closely, ask better questions and find the opportunity within the challenge.'], ['02', 'Design', 'We bring clarity to the big picture and shape an experience people want to use.'], ['03', 'Develop', 'We build with intention: secure, considered technology made to grow.'], ['04', 'Evolve', 'We keep learning from the real world and make what we build even better.']]

const companyStats = [
  { value: '50+', label: 'Projects Delivered', icon: PackageCheck },
  { value: '10+', label: 'Team Members', icon: UsersRound },
  { value: '5+', label: 'Products', icon: Boxes },
  { value: 'Global', label: 'Client Reach', icon: Globe2 },
]

export default function Home() {
  const reduceMotion = useReducedMotion()
  const entrance = (delay: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : delay },
  })

  return <>
    <section className="hero-section">
      <motion.div
        className="hero-watermark"
        aria-hidden="true"
        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 1.2, ease: [0.22, 1, 0.36, 1] }}
      >UYVO</motion.div>
      <div className="hero-copy">
        <motion.span className="eyebrow hero-eyebrow" {...entrance(0.08)}><span className="hero-badge-dot" /> INDEPENDENT TECHNOLOGY COMPANY</motion.span>
        <motion.h1 {...entrance(0.16)}>Turning Ideas into<br /><span>Intelligent Solutions.</span></motion.h1>
        <motion.p {...entrance(0.25)}>We build scalable software, AI-powered experiences and modern digital products that solve real-world problems.</motion.p>
        <motion.div className="hero-actions" {...entrance(0.34)}>
          <Link className="button-link hero-primary" to="/about">Explore UYVO <ArrowRight size={16} /></Link>
          <Link className="button-link button-outline hero-secondary" to="/solutions"><span className="solutions-glyph">▱</span> Our Solutions</Link>
        </motion.div>
        <motion.div className="hero-stats" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.09, delayChildren: reduceMotion ? 0 : 0.48 } } }}>
          {companyStats.map(({ value, label, icon: Icon }) => (
            <motion.div className="hero-stat" key={label} variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 12 }, visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.45 } } }}>
              <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
              <strong>{value}</strong>
              <span>{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about"><span>Scroll to Explore</span><span className="scroll-cue-icon"><ArrowDown size={15} /></span></a>
    </section>

    <section className="intro-section section-pad" id="about">
      <div className="intro-aside"><span className="eyebrow">A THOUGHTFUL TECHNOLOGY COMPANY</span><div className="intro-aside-mark">u<span>.</span></div></div>
      <div className="intro-main"><h2>Technology that moves<br />ideas <em>forward.</em></h2><p>UYVO is an emerging technology company focused on creating meaningful digital innovation. We combine engineering, creativity and intelligent technologies to transform ideas into practical solutions.</p><ButtonLink to="/about" secondary>More about UYVO</ButtonLink></div>
      <div className="principle-row">{[['01', 'Innovation'], ['02', 'Intelligence'], ['03', 'Evolution']].map(([n, label]) => <div className="principle" key={label}><span>{n}</span><b>{label}</b><MoveUpRight size={17} /></div>)}</div>
    </section>

    <section className="solutions-section section-pad">
      <SectionHeading eyebrow="WHAT WE DO" title="Engineering the next generation of technology." description="From the first spark of an idea to the systems that power it, we bring the right minds and technology together." />
      <div className="solution-grid">{solutions.map(({ title, copy, icon: Icon, id }, index) => <motion.div className="solution-card" key={id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .09 }}><div className="card-top"><span>{id}</span><Icon size={23} strokeWidth={1.45} /></div><h3>{title}</h3><p>{copy}</p><Link to="/solutions" aria-label={`Learn about ${title}`}><ArrowUpRight size={18} /></Link></motion.div>)}</div>
      <div className="section-link"><ButtonLink to="/solutions" secondary>Discover our solutions</ButtonLink></div>
    </section>

    <section className="product-section section-pad">
      <div className="product-head"><SectionHeading eyebrow="MADE FOR WHAT COMES NEXT" title="Products built to make a difference." description="Good technology should give people more room to do their best work. We’re building products with that in mind." /><ButtonLink to="/products" secondary>See all products</ButtonLink></div>
      <div className="product-grid">{products.map((product, index) => <motion.article className={`product-card product-card-${index + 1}`} key={product.name} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .12 }}><div className="product-art"><div className="product-art-ring" /><div className="product-art-orb" /><div className="product-art-block" /><span>{product.mark}</span></div><div className="product-info"><span className="eyebrow">{product.category}</span><h3>{product.name}</h3><p>{product.description}</p><Link to="/products">A first look <ArrowUpRight size={15} /></Link></div></motion.article>)}</div>
      <p className="demo-note">Our product portfolio is in development. Names and visuals are placeholders, not launched products.</p>
    </section>

    <section className="innovation-band">
      <div className="innovation-copy"><span className="eyebrow">LOOKING AHEAD</span><h2>Tomorrow starts with<br />what we build <em>today.</em></h2><p>We explore emerging technologies with curiosity and care—always looking for the human possibility behind the technical breakthrough.</p><ButtonLink to="/about">Our point of view</ButtonLink></div>
      <div className="innovation-visual" aria-hidden="true"><div className="innovation-circle c1" /><div className="innovation-circle c2" /><div className="innovation-circle c3" /><div className="innovation-core"><Sparkles size={28} strokeWidth={1.2} /></div><span className="tech-label t1">ARTIFICIAL INTELLIGENCE</span><span className="tech-label t2">CLOUD TECHNOLOGY</span><span className="tech-label t3">HUMAN-CENTRED DESIGN</span><span className="tech-label t4">SOFTWARE ARCHITECTURE</span></div>
    </section>

    <section className="approach-section section-pad">
      <SectionHeading eyebrow="HOW WE WORK" title="From idea to impact." description="A clear, collaborative process that keeps the work grounded and the possibilities open." centered />
      <div className="approach-line" />
      <div className="approach-grid">{steps.map(([number, title, copy], i) => <motion.div className="approach-step" key={number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }}><span className="step-number">{number}</span><span className="step-dot" /><h3>{title}</h3><p>{copy}</p></motion.div>)}</div>
    </section>

    <section className="closing-cta"><div><span className="eyebrow">THE FUTURE IS A TEAM EFFORT</span><h2>Have an idea?<br /><em>Let’s make it real.</em></h2></div><Link className="cta-circle" to="/contact" aria-label="Contact UYVO"><ArrowUpRight size={29} /></Link><span className="cta-decoration">UYVO / 2026</span></section>
  </>
}
