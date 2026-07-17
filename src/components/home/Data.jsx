import React, { useEffect, useState } from 'react';
import profilePhoto from '../../assets/profile.jpg';
import illustrationPhoto from '../../assets/vitor-suit.png';

const Data = () => {
  const [showIllustration, setShowIllustration] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowIllustration((prev) => !prev);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home__hero">
      <div className="home__copy">
        <p className="home__masthead">Toronto · Full-stack</p>

        <h1 className="home__title">
          Vitor
          <span className="home__title-break">Latorraca</span>
        </h1>

        <p className="home__lede">
          Full-stack developer shipping real products — from{' '}
          <a href="#portfolio" className="home__inline">Tribuna Brasileira</a> to
          production tools like Kinton Manager.
        </p>

        <div className="home__cta-row">
          <a href="#portfolio" className="button">
            View work
          </a>
          <a href="#contact" className="home__text-link">
            Contact
          </a>
        </div>
      </div>

      <figure className="home__portrait">
        <div
          className="home__portrait-frame media-frame media-frame--mat"
          onMouseEnter={() => setShowIllustration(true)}
          onMouseLeave={() => setShowIllustration(false)}
        >
          <img
            src={profilePhoto}
            alt="Vitor Latorraca"
            className={`home__portrait-img ${!showIllustration ? 'is-active' : ''}`}
          />
          <img
            src={illustrationPhoto}
            alt="Vitor Latorraca — illustration"
            className={`home__portrait-img home__portrait-img--alt ${showIllustration ? 'is-active' : ''}`}
          />
        </div>
        <figcaption className="home__portrait-cap">Toronto</figcaption>
      </figure>
    </div>
  );
};

export default Data;
