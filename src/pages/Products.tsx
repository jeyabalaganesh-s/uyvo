import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { products } from '../data/content'
import { ButtonLink } from '../components/Buttons'

export default function Products() {
  return <main className="subpage">
    <section className="page-hero"><span className="eyebrow">THE THINGS WE’RE MAKING</span><h1>Products built to<br /><em>make a difference.</em></h1><p>We’re creating digital tools to make everyday work simpler, smarter and more human.</p><span className="page-index">03 / PRODUCTS</span></section>
    <section className="products-list section-pad">{products.map((product, i) => <motion.article className="product-card product-page-card" key={product.name} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }}><div className="product-art"><div className="product-art-ring" /><div className="product-art-orb" /><div className="product-art-block" /><span>{product.mark}</span></div><div className="product-info"><span className="eyebrow">{product.category}</span><h2>{product.name}</h2><p>{product.description}</p><span className="placeholder-badge">A future product · Placeholder</span><span className="product-link-disabled" aria-disabled="true">Product details coming soon <ArrowUpRight size={15} /></span></div></motion.article>)}</section>
    <p className="demo-note centered-note">These concepts are placeholders and are not launched UYVO products.</p>
    <section className="page-end-cta"><h2>Interested in building something new?</h2><ButtonLink to="/contact">Let’s talk</ButtonLink></section>
  </main>
}
