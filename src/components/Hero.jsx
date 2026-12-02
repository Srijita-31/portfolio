import React, { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, ArrowRight, Download, MapPin, ChevronDown, Brain, Cloud, BarChart3 } from 'lucide-react';
import { profile } from '../data';

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((index) => (index + 1) % profile.roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const goTo = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-overlay" />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="badge">
            <span className="badge-dot" /> Available for new opportunities
          </span>

          <p className="hero-greeting">Hi, I&apos;m</p>
          <h1 className="hero-name">{profile.name}</h1>

          <h2 className="hero-role">
            <span className="role-text" key={roleIndex}>
              {profile.roles[roleIndex]}
            </span>
          </h2>

          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={() => goTo('projects')}>
              View My Work <ArrowRight size={18} />
            </button>
            {profile.resume && (
              <a className="btn btn-ghost" href={profile.resume} download>
                Download Resume <Download size={18} />
              </a>
            )}
          </div>

          <div className="hero-meta">
            <span className="hero-location">
              <MapPin size={16} /> {profile.location}
            </span>
            <div className="hero-socials">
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
        </div>

        <div className="hero-card-wrap">
          <div className="code-card">
            <div className="code-card-bar">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span className="code-card-title">srijita — zsh</span>
            </div>
            <div className="code-body">
              <p>
                <span className="prompt">~/srijita</span> <span className="cmd">$ whoami</span>
              </p>
              <p className="out">{profile.name}</p>
              <p>
                <span className="prompt">~/srijita</span> <span className="cmd">$ cat focus.txt</span>
              </p>
              <p className="out">AI/ML · Data Science · Full-Stack</p>
              <p>
                <span className="prompt">~/srijita</span> <span className="cmd">$ ls skills/</span>
              </p>
              <p className="out">python &nbsp;java &nbsp;pytorch &nbsp;docker &nbsp;aws &nbsp;rag</p>
              <p>
                <span className="prompt">~/srijita</span> <span className="cmd">$ status</span>
              </p>
              <p className="out status-out">
                <span className="status-dot" /> open to opportunities
                <span className="cursor" />
              </p>
            </div>
          </div>

          <div className="floating-chip chip-1">
            <Brain size={14} /> AI / ML
          </div>
          <div className="floating-chip chip-2">
            <Cloud size={14} /> Cloud
          </div>
          <div className="floating-chip chip-3">
            <BarChart3 size={14} /> Data
          </div>
        </div>
      </div>

      <button type="button" className="scroll-cue" onClick={() => goTo('about')} aria-label="Scroll to about section">
        <ChevronDown size={20} />
      </button>
    </section>
  );
};

export default Hero;
