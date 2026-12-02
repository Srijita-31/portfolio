import React from 'react';
import { Cloud, Award, BadgeCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { certifications } from '../data';

const iconMap = {
  cloud: Cloud,
  award: Award,
};

const Certifications = () => (
  <section id="certifications" className="section">
    <div className="container">
      <SectionHeading eyebrow="Certifications" title="Continuous learning" />

      <div className="cert-grid">
        {certifications.map((cert, index) => {
          const Icon = iconMap[cert.icon] || Award;
          return (
            <Reveal className="cert-card" key={cert.title} delay={index * 90}>
              <span className="cert-icon">
                <Icon size={26} />
              </span>
              <div className="cert-body">
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
              </div>
              <BadgeCheck className="cert-check" size={22} />
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default Certifications;
