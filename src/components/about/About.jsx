import React from 'react';
import CV from "../../assets/Vitor-Latorraca.pdf";
import "./about.css";

const EXPERIENCE = [
  {
    role: 'IT Business Systems Analyst',
    place: 'Polytarp Products — Toronto',
    period: 'Sep 2026 — Present',
    detail:
      'Power BI dashboards and workspace administration, Epicor Kinetic (BAQs, Application Studio), and Microsoft 365 / Power Platform (Power Apps, Power Automate, SharePoint).',
  },
  {
    role: 'Full-Stack Developer',
    place: 'Tribuna Brasileira',
    period: '2025 — Present',
    detail: 'Flagship product — social newspaper for Brazilian football.',
  },
  {
    role: 'Full-Stack Developer',
    place: 'Kinton Loyalty',
    period: '2025',
    detail: 'Loyalty card shipped to production for Kinton Ramen.',
  },
];

const SKILLS = [
  'Power BI',
  'Epicor Kinetic',
  'BAQs',
  'Application Studio',
  'Microsoft 365',
  'Power Apps',
  'Power Automate',
  'SharePoint',
  'React',
  'TypeScript',
  'Node.js',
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
          IT Business Systems Analyst at Polytarp Products in Toronto since
          September 2026. I turn business data and processes into Power BI
          dashboards, Epicor Kinetic and Power Platform solutions — and build
          web products with React, Node.js and TypeScript.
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
              <a href="#contact">Get in touch →</a>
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
