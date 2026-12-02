import React from 'react';
import Reveal from './Reveal';

const SectionHeading = ({ eyebrow, title, description }) => (
  <Reveal className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2 className="section-title">{title}</h2>
    {description && <p className="section-desc">{description}</p>}
  </Reveal>
);

export default SectionHeading;
