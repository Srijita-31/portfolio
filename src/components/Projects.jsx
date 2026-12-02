import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { projects } from '../data';

const Projects = () => (
  <section id="projects" className="section">
    <div className="container">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've built"
        description="Production-minded systems spanning retrieval-augmented AI, automated hiring, and clean backend architecture."
      />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal className="project-card" key={project.title} delay={index * 90}>
            <div className="project-top">
              <span className="project-index">0{index + 1}</span>
              <span className="project-badge">{project.badge}</span>
            </div>

            <h3 className="project-title">{project.title}</h3>
            <p className="project-subtitle">{project.subtitle}</p>

            <ul className="project-points">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
              <Github size={16} /> View on GitHub
              <ArrowUpRight size={15} />
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
