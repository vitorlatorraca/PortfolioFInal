import React from 'react';
import CV from "../../assets/Vitor-Latorraca.pdf";
import "./about.css";

const SKILLS = [
  'react',
  'typescript',
  'node.js',
  'express',
  'mongodb',
  'javascript',
  'git',
];

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="about__container container">
        <header className="about__header">
          <span className="section__number">About</span>
          <h2 className="section__title">About</h2>
        </header>

        <div className="about__body">
          <div className="about__text">
            <p className="about__lead">
              Full-stack developer in Toronto. I build with React, Node.js and
              TypeScript — clean APIs, solid UI, software that ships.
            </p>
            <p className="about__paragraph">
              Open to full-time roles, freelance and product work.
            </p>
            <a download="" href={CV} className="button about__cv">
              Download CV <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="about__skills">
            <h3 className="about__skills-title">Stack</h3>
            <ul className="about__skills-list">
              {SKILLS.map((skill) => (
                <li key={skill} className="about__skill">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
