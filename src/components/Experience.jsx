import React from 'react';
import { Briefcase } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { experience } from '../data';

const Experience = () => (
  <section id="experience" className="section">
    <div className="container">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've made an impact"
        description="Internships across AI/ML engineering, cloud, and data analysis — each one shipping real systems."
      />

      <div className="timeline">
        {experience.map((job, index) => (
          <Reveal className="timeline-item" key={`${job.company}-${job.role}`} delay={index * 90}>
            <span className="timeline-dot" />
            <article className="timeline-card">
              <div className="timeline-top">
                <div>
                  <h3 className="role-title">{job.role}</h3>
                  <p className="company">
                    <Briefcase size={15} /> {job.company}
                  </p>
                </div>
                <span className="period">{job.period}</span>
              </div>

              <ul className="timeline-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="tags">
                {job.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
