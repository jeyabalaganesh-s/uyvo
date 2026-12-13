import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Clock3 } from 'lucide-react'
import { articles } from '../data/content'
import { ButtonLink } from '../components/Buttons'

export default function Article() {
  const { slug } = useParams()
  const article = articles.find(item => item.slug === slug)
  if (!article) return <main className="subpage not-found"><span className="eyebrow">JOURNAL</span><h1>That story isn’t here.</h1><ButtonLink to="/blog" secondary>Back to the journal</ButtonLink></main>
  return <main className="article-page">
    <div className="article-top"><Link to="/blog"><ArrowLeft size={15} /> Back to journal</Link><span className="eyebrow">{article.category}</span></div>
    <header className="article-header"><h1>{article.title}</h1><p>{article.excerpt}</p><div className="article-meta">{article.date} <i /> <Clock3 size={14} /> {article.readTime}</div></header>
    <div className="article-cover" style={{ backgroundImage: `url(${article.image})` }} />
    <article className="article-body"><p className="article-lede">{article.excerpt}</p><p>Technology moves quickly. The work of making something meaningful asks us to slow down just enough to understand the people, context and real needs behind the brief.</p><h2>Start with the question</h2><p>Before choosing a tool or drawing a screen, we try to get closer to the problem. What feels unnecessarily difficult? What would make a day easier? What should be possible that isn’t possible today?</p><p>These are not always easy questions, but they make the answers more useful. A thoughtful start gives the team a shared direction—and leaves room for better ideas to appear along the way.</p><h2>Make room for what’s next</h2><p>Good technology is never finished. It learns from the people who use it, adapts to changing needs and creates space for new possibilities. That is why we believe strong foundations and open-minded teams matter just as much as the first release.</p><p>Build with intention. Stay curious. Keep evolving.</p></article>
    <div className="article-end"><Link to="/blog"><ArrowLeft size={15} /> All journal stories</Link><ButtonLink to="/contact">Talk with UYVO</ButtonLink></div>
  </main>
}
