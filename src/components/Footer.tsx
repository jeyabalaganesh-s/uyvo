import { ArrowUpRight, Linkedin, Instagram, Github } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-about"><Link className="brand footer-brand" to="/"><img src="/assets/logo.png" alt="UYVO" /></Link><p>UYVO is a technology company building intelligent software, innovative products and digital experiences for a better tomorrow.</p><div className="social-links"><a href="https://www.linkedin.com" aria-label="LinkedIn"><Linkedin size={17} /></a><a href="https://www.instagram.com" aria-label="Instagram"><Instagram size={17} /></a><a href="https://github.com" aria-label="GitHub"><Github size={17} /></a></div></div>
        <div className="footer-column"><span>EXPLORE</span><Link to="/about">About</Link><Link to="/solutions">Solutions</Link><Link to="/products">Products</Link><Link to="/careers">Careers</Link></div>
        <div className="footer-column"><span>DISCOVER</span><Link to="/blog">Journal</Link><Link to="/contact">Contact</Link><a href="mailto:hello@uyvo.in">hello@uyvo.in <ArrowUpRight size={13} /></a></div>
        <div className="footer-note"><span>LET'S MAKE SOMETHING MATTER.</span><Link to="/contact">Have a good idea?<br /><b>We’d love to hear it.</b><ArrowUpRight size={18} /></Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} UYVO Technologies. All rights reserved.</span><span>Made for what comes next.</span></div>
    </footer>
  )
}
