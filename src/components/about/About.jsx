import React from 'react';
import CV from "../../assets/Vitor-Latorraca.pdf";
import "./about.css";

const EXPERIENCE = [
  {
    role: 'Full-Stack Developer',
    place: 'Tribuna Brasileira',
    period: '2025 — Present',
    detail: 'Flagship product — social newspaper for Brazilian football.',
  },
  {
    role: 'Full-Stack Developer',
    place: 'Kinton Manager',
    period: '2025',
    detail: 'Loyalty platform shipped to production for Kinton Ramen.',
  },
];

const SKILLS = [
  'React',
  'TypeScript',
  'Node.js',
  'Express',
  'MongoDB',
  'Prisma',
  'JavaScript',
  'Git',
];

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="about__container container">
        <header className="about__header">
          <span className="section__number">Overview</span>
          <h2 className="section__title">About & experience</h2>
        </header>

        <p className="about__lead">
          Full-stack developer in Toronto. I design and build products end-to-end
          with React, Node.js and TypeScript — from architecture to shipping.
        </p>

        <div className="about__panel">
          <div className="about__block">
            <div className="about__block-head">
              <h3>Experience</h3>
            </div>
            <ul className="about__experience">
              {EXPERIENCE.map((item) => (
                <li key={item.place}>
                  <div className="about__exp-mark" aria-hidden="true">
                    {item.place.slice(0, 1)}
                  </div>
                  <div className="about__exp-body">
                    <div className="about__exp-top">
                      <strong>{item.role}</strong>
                      <span>{item.period}</span>
                    </div>
                    <p className="about__exp-place">{item.place}</p>
                    <p className="about__exp-detail">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="about__block">
            <div className="about__block-head">
              <h3>Skills</h3>
              <a href="#contact">Hire me →</a>
            </div>
            <ul className="about__skills-list">
              {SKILLS.map((skill) => (
                <li key={skill} className="about__skill">
                  {skill}
                </li>
              ))}
            </ul>
            <a download="" href={CV} className="button about__cv">
              Download CV <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
