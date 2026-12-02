import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, profile } from '../data';

const Footer = () => {
  const year = new Date().getFullYear();

  const goTo = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-mark">SG</span>
          <div>
            <p className="footer-name">{profile.name}</p>
            <p className="footer-role">Software Engineer · AI/ML & Data</p>
          </div>
        </div>

        <nav className="footer-links" aria-label="Footer">
          {navLinks.map((link) => (
            <button type="button" key={link.id} onClick={() => goTo(link.id)}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="footer-socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <Github size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Send an email">
            <Mail size={18} />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copy">© {year} {profile.name}. All rights reserved.</p>
        <p className="footer-copy">Designed &amp; built with React.</p>
      </div>
    </footer>
  );
};

export default Footer;
