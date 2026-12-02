import React, { useEffect, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { navLinks, profile } from '../data';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      const offset = window.innerHeight * 0.35;
      let current = '';
      navLinks.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= offset) {
          current = id;
        }
      });
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (id) => {
    setMenuOpen(false);
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a
          href="#home"
          className="brand"
          onClick={(event) => {
            event.preventDefault();
            goTo('home');
          }}
        >
          <span className="brand-mark">SG</span>
          <span className="brand-name">
            {profile.firstName} <span>{profile.lastName}</span>
          </span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Primary">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`nav-link ${active === link.id ? 'active' : ''}`}
              onClick={() => goTo(link.id)}
            >
              {link.label}
            </button>
          ))}
          {profile.resume && (
            <a
              className="btn btn-primary btn-sm nav-mobile-cta"
              href={profile.resume}
              download
              onClick={() => setMenuOpen(false)}
            >
              <Download size={16} /> Resume
            </a>
          )}
        </nav>

        <div className="nav-actions">
          {profile.resume && (
            <a className="btn btn-ghost btn-sm nav-resume" href={profile.resume} download>
              <Download size={16} /> Resume
            </a>
          )}
          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
