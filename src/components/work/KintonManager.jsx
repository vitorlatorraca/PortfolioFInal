import React, { useState } from 'react';
import KintonImage from '../../assets/kinton-loyalty.png';
import VideoModal from './VideoModal';
import './kintonManager.css';

const KintonManager = () => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Kinton Loyalty Videos
  const kintonVideos = [
    {
      title: 'Kinton Loyalty - Demo',
      url: '/videos/kinton-manager-demo.mp4',
      type: 'local',
      description: 'Complete demonstration of the Kinton Ramen loyalty card.'
    }
  ];

  return (
    <section className="kinton section" id="portfolio">
      <div className="kinton__container container">
        <div className="kinton__header">
          <span className="kinton__badge">Featured Project</span>
          <h2 className="section__title">Kinton Loyalty</h2>
          <p className="kinton__subtitle">
            Customer loyalty card for Kinton Ramen — visits, rewards and QR check-in,
            live in production.
          </p>
        </div>

        <div className="kinton__content grid">
          <div className="kinton__image-wrapper">
            <div className="kinton__image-container">
              <img 
                src={KintonImage} 
                alt="Kinton Loyalty — customer card"
                className="kinton__image"
              />
              <div className="kinton__image-overlay"></div>
            </div>
          </div>

          <div className="kinton__details">
            <div className="kinton__description">
              <h3 className="kinton__details-title">About the Project</h3>
              <p className="kinton__text">
                Kinton Loyalty is the customer-facing loyalty card for Kinton Ramen.
                Guests track visits, unlock free appetizers and ramen, and check in
                with a QR code — all in a mobile-first experience.
              </p>
              <p className="kinton__text">
                Built with real-time sync, secure auth, and a responsive UI that
                works across devices.
              </p>
            </div>

            <div className="kinton__tech">
              <h3 className="kinton__details-title">Technologies Used</h3>
              <div className="kinton__tech-list">
                <span className="kinton__tech-item">React</span>
                <span className="kinton__tech-item">Node.js</span>
                <span className="kinton__tech-item">Prisma</span>
                <span className="kinton__tech-item">MongoDB</span>
                <span className="kinton__tech-item">Express</span>
                <span className="kinton__tech-item">TypeScript</span>
              </div>
            </div>

            <div className="kinton__links">
              <a 
                href="https://github.com/vitorlatorraca/KintonManager" 
                target="_blank" 
                rel="noopener noreferrer"
                className="button button--flex kinton__button"
              >
                <i className="uil uil-github-alt"></i>
                View on GitHub
              </a>
              <a 
                href="https://kinton-loyalty.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="button button--flex kinton__button kinton__button--secondary"
              >
                <i className="uil uil-external-link-alt"></i>
                Live Demo
              </a>
              {kintonVideos.length > 0 && (
                <button
                  onClick={() => setIsVideoModalOpen(true)}
                  className="button button--flex kinton__button kinton__button--video"
                >
                  <i className="uil uil-play-circle"></i>
                  Watch Videos
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <VideoModal
        videos={kintonVideos}
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />
    </section>
  );
};

export default KintonManager;

