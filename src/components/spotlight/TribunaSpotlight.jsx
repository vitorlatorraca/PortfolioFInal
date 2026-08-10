import React, { useState } from 'react';
import shotFeed from '../../assets/tribuna-feed.png';
import shotVaiEVem from '../../assets/tribuna-vai-e-vem.png';
import shotMeuTime from '../../assets/tribuna-meu-time.png';
import shotAvaliacao from '../../assets/tribuna-avaliacao.png';
import shotClassificacao from '../../assets/tribuna-classificacao.png';
import shotNoticias from '../../assets/tribuna-noticias.png';
import './tribunaSpotlight.css';

const HIGHLIGHTS = [
  {
    title: 'Social feed',
    text: 'A digital stands experience with posts, reactions and real-time conversation.',
  },
  {
    title: 'Vai e Vem',
    text: 'Transfer market — rumors, fan votes and community opinion.',
  },
  {
    title: 'Meu Time',
    text: 'Club hub with roster, ratings and editorial coverage.',
  },
];

const GALLERY = [
  { src: shotFeed, label: 'Feed' },
  { src: shotVaiEVem, label: 'Vai e Vem' },
  { src: shotAvaliacao, label: 'Ratings' },
  { src: shotClassificacao, label: 'Standings' },
  { src: shotNoticias, label: 'News' },
  { src: shotMeuTime, label: 'Meu Time' },
];

const TribunaSpotlight = () => {
  const [activeShot, setActiveShot] = useState(0);

  return (
    <section className="edition section" id="tribuna">
      <div className="edition__container container">
        <header className="edition__intro">
          <div className="edition__intro-top">
            <span className="section__number">Case study</span>
            <span className="edition__year">2025–26</span>
          </div>
          <h2 className="edition__name">Tribuna Brasileira</h2>
          <p className="edition__tagline">the newspaper that talks</p>
          <p className="edition__dek">
            Social newspaper for Brazilian football — feed, transfers, Meu Time,
            ratings and journalism in one full-stack product.
          </p>
          <ul className="edition__stack">
            {['React', 'TypeScript', 'Node.js', 'MongoDB', 'Real-time'].map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <div className="edition__actions">
            <a
              href="https://github.com/vitorlatorraca/futwitter"
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href="#portfolio" className="edition__back-link">
              ← All work
            </a>
          </div>
        </header>

        <div className="edition__highlights">
          {HIGHLIGHTS.map((item) => (
            <article key={item.title} className="edition__highlight">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="edition__gallery">
          <div className="edition__gallery-main media-frame media-frame--mat">
            <img
              src={GALLERY[activeShot].src}
              alt={`Tribuna — ${GALLERY[activeShot].label}`}
              className="edition__gallery-hero"
            />
          </div>

          <div className="edition__gallery-thumbs" role="tablist" aria-label="Product screens">
            {GALLERY.map((shot, index) => (
              <button
                key={shot.label}
                type="button"
                role="tab"
                aria-selected={activeShot === index}
                className={`edition__thumb media-frame ${activeShot === index ? 'is-active' : ''}`}
                onClick={() => setActiveShot(index)}
              >
                <img src={shot.src} alt="" />
                <span>{shot.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TribunaSpotlight;
