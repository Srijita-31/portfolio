import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import Reveal from './Reveal';
import { profile } from '../data';

const Contact = () => (
  <section id="contact" className="section">
    <div className="container">
      <Reveal className="contact-panel">
        <span className="eyebrow">Contact</span>
        <h2 className="contact-title">Let&apos;s build something great together</h2>
        <p className="contact-text">
          I&apos;m open to software engineering, AI/ML, and data roles. Whether you have a role in mind or just want to
          connect, my inbox is always open.
        </p>

        <div className="contact-actions">
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>
            <Send size={18} /> Say hello
          </a>
          <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} /> Connect on LinkedIn
          </a>
        </div>

        <div className="contact-cards">
          <a className="contact-card" href={`mailto:${profile.email}`}>
            <Mail size={20} />
            <span className="contact-card-label">Email</span>
            <span className="contact-card-value">{profile.email}</span>
          </a>
          <a className="contact-card" href={`tel:${profile.phoneHref}`}>
            <Phone size={20} />
            <span className="contact-card-label">Phone</span>
            <span className="contact-card-value">{profile.phone}</span>
          </a>
          <div className="contact-card">
            <MapPin size={20} />
            <span className="contact-card-label">Location</span>
            <span className="contact-card-value">{profile.location}</span>
          </div>
        </div>

        <div className="contact-socials">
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
      </Reveal>
    </div>
  </section>
);

export default Contact;
