import React from 'react';
import { CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { profile, stats, education } from '../data';

const highlights = [
  'Translate complex datasets into clear, actionable insights',
  'Ship AI/ML features end-to-end — from data to deployment',
  'Communicate technical work through clean, precise documentation',
];

const About = () => (
  <section id="about" className="section">
    <div className="container">
      <SectionHeading eyebrow="About" title="Engineer by craft, analyst by instinct" />

      <div className="about-grid">
        <Reveal className="about-text">
          <p className="lead">{profile.summary}</p>
          <p>
            I recently completed my B.Tech in Computer Science and Engineering at MCKV Institute of Engineering, and
            I&apos;ve spent the last few years building AI-powered products and data pipelines across three internships.
          </p>

          <ul className="about-points">
            {highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={20} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="about-location">
            <MapPin size={16} /> Based in {profile.location}
          </div>
        </Reveal>

        <div className="about-side">
          <Reveal className="stats-grid" delay={80}>
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </Reveal>

          <Reveal className="edu-card" delay={160}>
            <div className="edu-head">
              <span className="edu-icon">
                <GraduationCap size={22} />
              </span>
              <div>
                <p className="edu-period">{education.period}</p>
                <h3 className="edu-degree">{education.degree}</h3>
              </div>
            </div>
            <p className="edu-institution">{education.institution}</p>
            <span className="edu-cgpa">{education.detail}</span>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

export default About;
