import React from 'react';
import { Code2, Brain, BarChart3, Server, Database, Cloud, Bot, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { skillGroups } from '../data';

const iconMap = {
  code: Code2,
  brain: Brain,
  chart: BarChart3,
  server: Server,
  database: Database,
  cloud: Cloud,
  bot: Bot,
  sparkles: Sparkles,
};

const Skills = () => (
  <section id="skills" className="section">
    <div className="container">
      <SectionHeading
        eyebrow="Skills"
        title="My toolkit"
        description="The languages, frameworks, and platforms I use to turn ideas into reliable software."
      />

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = iconMap[group.icon] || Code2;
          return (
            <Reveal className="skill-card" key={group.title} delay={index * 60}>
              <div className="skill-head">
                <span className="skill-icon">
                  <Icon size={20} />
                </span>
                <h3 className="skill-title">{group.title}</h3>
              </div>
              <div className="chips">
                {group.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default Skills;
