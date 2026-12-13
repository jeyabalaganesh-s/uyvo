import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Clock3 } from 'lucide-react'
import { articles } from '../data/content'

export default function Blog() {
  const [featured, ...rest] = articles
  return <main className="subpage">
    <section className="page-hero journal-hero"><span className="eyebrow">NOTES FROM THE FUTURE</span><h1>Thinking out loud.<br /><em>Looking ahead.</em></h1><p>Ideas, perspectives and questions from the work of making technology more meaningful.</p><span className="page-index">05 / JOURNAL</span></section>
    <section className="featured-article section-pad"><Link to={`/blog/${featured.slug}`} className="featured-visual" style={{ backgroundImage: `url(${featured.image})` }} aria-label={`Read ${featured.title}`}><span>FEATURED STORY <ArrowUpRight size={16} /></span></Link><div className="featured-copy"><span className="eyebrow">{featured.category}</span><h2><Link to={`/blog/${featured.slug}`}>{featured.title}</Link></h2><p>{featured.excerpt}</p><span className="article-meta">{featured.date} <i /> <Clock3 size={14} /> {featured.readTime}</span><Link className="text-button" to={`/blog/${featured.slug}`}>Read the story <span>↗</span></Link></div></section>
    <section className="journal-section section-pad"><div className="journal-head"><div><span className="eyebrow">THE JOURNAL</span><h2>Fresh perspectives.</h2></div><span>{articles.length.toString().padStart(2, '0')} STORIES</span></div><div className="article-grid">{rest.map((article, i) => <motion.article className="article-card" key={article.slug} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}><Link to={`/blog/${article.slug}`} className="article-image" style={{ backgroundImage: `url(${article.image})` }} aria-label={`Read ${article.title}`} /><div className="article-card-copy"><span className="eyebrow">{article.category}</span><h3><Link to={`/blog/${article.slug}`}>{article.title}</Link></h3><p>{article.excerpt}</p><div className="article-meta">{article.date} <i /> <Clock3 size={13} /> {article.readTime}<Link to={`/blog/${article.slug}`} aria-label={`Read ${article.title}`}><ArrowUpRight size={16} /></Link></div></div></motion.article>)}</div></section>
  </main>
}
