import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [['About', '/about'], ['Solutions', '/solutions'], ['Products', '/products'], ['Careers', '/careers'], ['Blog', '/blog']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="UYVO home" onClick={() => setOpen(false)}><img src="/assets/logo.png" alt="UYVO" /></Link>
        <div className={`nav-links${open ? ' nav-open' : ''}`}>
          <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
          {links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
          <Link className="nav-contact-mobile" to="/contact" onClick={() => setOpen(false)}>Contact Us <span>→</span></Link>
        </div>
        <Link className="nav-contact" to="/contact">Contact Us <span>→</span></Link>
        <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
    </header>
  )
}
