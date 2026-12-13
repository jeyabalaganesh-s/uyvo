import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import { articles } from './data/content'

const siteOrigin = 'https://uyvo.in'
const defaultDescription = 'UYVO is an independent technology company building scalable software, AI-powered experiences and digital products.'
const pageMetadata: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'UYVO | Independent Technology Company',
    description: 'We build scalable software, AI-powered experiences and modern digital products that solve real-world problems.',
  },
  '/about': {
    title: 'About UYVO | Thoughtful Technology & Innovation',
    description: 'Meet UYVO, an independent technology company bringing engineering, creativity and intelligent technologies together.',
  },
  '/solutions': {
    title: 'Software, AI & Digital Solutions | UYVO',
    description: 'Explore UYVO software development, artificial intelligence, SaaS and digital innovation capabilities.',
  },
  '/products': {
    title: 'Digital Products in Development | UYVO',
    description: 'Discover the thoughtful digital products UYVO is developing to make everyday work simpler, smarter and more human.',
  },
  '/careers': {
    title: 'Careers at UYVO | Build What’s Next',
    description: 'Explore opportunities to join UYVO and build thoughtful technology, software and digital products with a growing team.',
  },
  '/blog': {
    title: 'Technology Journal & Perspectives | UYVO',
    description: 'Read ideas, perspectives and questions from UYVO on software, artificial intelligence and meaningful technology.',
  },
  '/contact': {
    title: 'Contact UYVO | Discuss Your Technology Project',
    description: 'Get in touch with UYVO to discuss software development, artificial intelligence or your next digital product.',
  },
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.content = content
}

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Solutions = lazy(() => import('./pages/Solutions'))
const Products = lazy(() => import('./pages/Products'))
const Careers = lazy(() => import('./pages/Careers'))
const Blog = lazy(() => import('./pages/Blog'))
const Article = lazy(() => import('./pages/Article'))
const Contact = lazy(() => import('./pages/Contact'))

function PageMotion({ children }: { children: React.ReactNode }) {
  return <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .28 }}>{children}</motion.div>
}

export default function App() {
  const location = useLocation()
  const [loading, setLoading] = useState(true)
  const pageContent = useRef<HTMLDivElement>(null)
  const finishLoading = useCallback(() => setLoading(false), [])

  useEffect(() => {
    const content = pageContent.current
    if (!content) return
    if (loading) content.setAttribute('inert', '')
    else content.removeAttribute('inert')
  }, [loading])

  useEffect(() => {
    const article = location.pathname.startsWith('/blog/')
      ? articles.find((item) => item.slug === location.pathname.slice('/blog/'.length))
      : undefined
    const isKnownPage = Object.prototype.hasOwnProperty.call(pageMetadata, location.pathname)
    const page = article
      ? { title: `${article.title} | UYVO Journal`, description: article.excerpt }
      : pageMetadata[location.pathname] || {
        title: 'Page Not Found | UYVO',
        description: defaultDescription,
      }
    const canonicalPath = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '')
    const canonicalUrl = new URL(canonicalPath, siteOrigin).href
    const imageUrl = article?.image || `${siteOrigin}/assets/logo.png`
    const pageType = article ? 'article' : 'website'

    document.title = page.title
    setMeta('name', 'description', page.description)
    setMeta('name', 'robots', isKnownPage || article ? 'index, follow, max-image-preview:large' : 'noindex, follow')
    setMeta('property', 'og:type', pageType)
    setMeta('property', 'og:site_name', 'UYVO')
    setMeta('property', 'og:locale', 'en_IN')
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta('property', 'og:image', imageUrl)
    setMeta('property', 'og:image:secure_url', imageUrl)
    setMeta('property', 'og:image:alt', article ? article.title : 'UYVO Technologies logo')
    if (article) {
      document.head.querySelectorAll('meta[property="og:image:type"], meta[property="og:image:width"], meta[property="og:image:height"]').forEach((meta) => meta.remove())
    } else {
      setMeta('property', 'og:image:type', 'image/png')
      setMeta('property', 'og:image:width', '2172')
      setMeta('property', 'og:image:height', '724')
    }
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)
    setMeta('name', 'twitter:image', imageUrl)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl

    const structuredData: Record<string, unknown>[] = [
      {
        '@type': article ? 'BlogPosting' : 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        name: page.title,
        description: page.description,
        url: canonicalUrl,
        isPartOf: { '@id': `${siteOrigin}/#website` },
        inLanguage: 'en-IN',
      },
    ]
    if (article) {
      const publishedAt = new Date(article.date)
      structuredData[0].headline = article.title
      structuredData[0].image = article.image
      structuredData[0].author = { '@type': 'Organization', name: 'UYVO Technologies', '@id': `${siteOrigin}/#organization` }
      structuredData[0].publisher = { '@id': `${siteOrigin}/#organization` }
      if (!Number.isNaN(publishedAt.getTime())) {
        structuredData[0].datePublished = publishedAt.toISOString().slice(0, 10)
      }
    }
    let schema = document.head.querySelector<HTMLScriptElement>('script[data-page-schema]')
    if (!schema) {
      schema = document.createElement('script')
      schema.type = 'application/ld+json'
      schema.dataset.pageSchema = 'true'
      document.head.appendChild(schema)
    }
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': structuredData,
    }).replace(/</g, '\\u003c')

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])
  return <>
    <AnimatePresence>{loading && <Preloader key="uyvo-preloader" onComplete={finishLoading} />}</AnimatePresence>
    <div ref={pageContent} aria-hidden={loading}>
      <Navbar />
      <AnimatePresence mode="wait"><PageMotion key={location.pathname}><Suspense fallback={<div className="page-loading" aria-label="Loading page" />}><Routes location={location}><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/solutions" element={<Solutions />} /><Route path="/products" element={<Products />} /><Route path="/careers" element={<Careers />} /><Route path="/blog" element={<Blog />} /><Route path="/blog/:slug" element={<Article />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<main className="subpage not-found"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>This path hasn’t<br /><em>been built yet.</em></h1><a className="button-link" href="/">Back home <span>↗</span></a></main>} /></Routes></Suspense></PageMotion></AnimatePresence>
      <Footer />
    </div>
  </>
}
