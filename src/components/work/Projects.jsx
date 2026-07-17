import React, { useState } from 'react';
import KintonImage from '../../assets/kinton-manager.png';
import TribunaImage from '../../assets/tribuna-feed.png';
import VideoModal from './VideoModal';
import './projects.css';

const PROJECTS = [
  {
    id: 'tribuna',
    year: '2025',
    title: 'Tribuna Brasileira',
    flagship: true,
    description:
      'O jornal que conversa — social feed, Vai e Vem transfers, Meu Time, ratings and journalism for Brazilian football. Largest full-stack build.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Real-time'],
    githubUrl: 'https://github.com/vitorlatorraca/futwitter',
    demoUrl: null,
    image: TribunaImage,
    caseStudy: '#tribuna',
  },
  {
    id: 'kinton',
    year: '2025',
    title: 'Kinton Manager',
    flagship: false,
    description:
      'Loyalty platform for Kinton Ramen — customer tracking, rewards and analytics. Live in production.',
    technologies: ['React', 'Node.js', 'Prisma', 'MongoDB', 'TypeScript'],
    githubUrl: 'https://github.com/vitorlatorraca/KintonManager',
    demoUrl: 'https://kinton-manager.vercel.app/',
    image: KintonImage,
    videos: [
      {
        title: 'Kinton Manager - Demo',
        url: '/videos/kinton-manager-demo.mp4',
        type: 'local',
        description: 'Complete demonstration of the Kinton Manager loyalty system.',
      },
    ],
  },
];

const Projects = () => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedProjectVideos, setSelectedProjectVideos] = useState([]);

  return (
    <section className="projects section" id="portfolio">
      <div className="projects__container container">
        <header className="projects__header">
          <span className="section__number">Work</span>
          <h2 className="section__title">Projects</h2>
          <p className="projects__lede">
            Selected builds — flagship product first, then shipping work.
          </p>
        </header>

        <ol className="projects__list">
          {PROJECTS.map((project, idx) => (
            <li
              key={project.id}
              className={`project-row ${project.flagship ? 'project-row--flagship' : ''}`}
            >
              <div className="project-row__index">
                {String(idx + 1).padStart(2, '0')}
              </div>

              <div className="project-row__main">
                <div className="project-row__head">
                  <h3 className="project-row__title">{project.title}</h3>
                  {project.flagship && (
                    <span className="project-row__badge">Flagship</span>
                  )}
                  <span className="project-row__year">{project.year}</span>
                </div>
                <p className="project-row__desc">{project.description}</p>
                <ul className="project-row__tech">
                  {project.technologies.map((t) => (
                    <li key={t} className="project-row__tech-item">{t}</li>
                  ))}
                </ul>
                <div className="project-row__links">
                  {project.caseStudy && (
                    <a href={project.caseStudy} className="project-row__link">
                      case study →
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-row__link"
                  >
                    github ↗
                  </a>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-row__link"
                    >
                      live demo ↗
                    </a>
                  )}
                  {project.videos?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProjectVideos(project.videos);
                        setIsVideoModalOpen(true);
                      }}
                      className="project-row__link project-row__link--btn"
                    >
                      watch demo
                    </button>
                  )}
                </div>
              </div>

              <a
                href={project.caseStudy || project.demoUrl || project.githubUrl}
                target={project.caseStudy ? undefined : '_blank'}
                rel={project.caseStudy ? undefined : 'noopener noreferrer'}
                className="project-row__preview media-frame media-frame--mat"
                aria-label={`Preview ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-row__image"
                />
              </a>
            </li>
          ))}
        </ol>
      </div>

      <VideoModal
        videos={selectedProjectVideos}
        isOpen={isVideoModalOpen}
        onClose={() => {
          setIsVideoModalOpen(false);
          setSelectedProjectVideos([]);
        }}
      />
    </section>
  );
};

export default Projects;
