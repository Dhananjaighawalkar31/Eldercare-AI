import { ArrowRight, HeartHandshake, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';

export default function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  function closeMenu() { setMenuOpen(false); }

  return <div className="public-site">
    <header className="public-header">
      <div className="public-header__inner">
        <Link to="/" className="public-brand" onClick={closeMenu} aria-label="Kindred Care home">
          <span className="public-brand__mark"><HeartHandshake size={22} aria-hidden="true" /></span>
          <span><strong>kindred</strong><small>CARE MONITOR</small></span>
        </Link>
        <button className="mobile-menu-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`public-nav${menuOpen ? ' public-nav--open' : ''}`} aria-label="Public navigation">
          <a href="/#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="/#features" onClick={closeMenu}>Features</a>
          <a href="/#questions" onClick={closeMenu}>Questions</a>
          <NavLink to="/login" onClick={closeMenu}>Log in</NavLink>
          <Link className="button button--primary public-nav__cta" to="/register" onClick={closeMenu}>Create an account <ArrowRight size={15} /></Link>
        </nav>
      </div>
    </header>
    <main className="public-main"><Outlet /></main>
    <footer className="public-footer">
      <div className="public-footer__main">
        <Link to="/" className="public-brand public-brand--footer"><span className="public-brand__mark"><HeartHandshake size={20} /></span><span><strong>kindred</strong><small>CARE MONITOR</small></span></Link>
        <p>A clearer view of the routines your family has recorded.</p>
        <div className="public-footer__links"><Link to="/login">Log in</Link><Link to="/register">Create an account</Link><a href="/#questions">How it works</a></div>
      </div>
      <div className="public-footer__bottom"><span>Kindred Care Wellbeing Monitor</span><span>For routine tracking only. Not medical advice or emergency care.</span></div>
    </footer>
  </div>;
}
