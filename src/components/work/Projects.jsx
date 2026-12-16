import React, { useState } from 'react';
import KintonImage from '../../assets/kinton-loyalty.png';
import KintonManagerImage from '../../assets/kinton-manager.png';
import TribunaImage from '../../assets/tribuna-feed.png';
import VideoModal from './VideoModal';
import './projects.css';

const PROJECTS = [
  {
    id: 'tribuna',
    year: '2025',
    title: 'Tribuna Brasileira',
    flagship: true,
    category: 'Full-stack product',
    description:
      'The newspaper that talks — social feed, Vai e Vem, Meu Time, ratings and journalism for Brazilian football.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/vitorlatorraca/futwitter',
    image: TribunaImage,
    caseStudy: '#tribuna',
  },
  {
    id: 'kinton',
    year: '2025',
    title: 'Kinton Loyalty',
    flagship: false,
    category: 'Loyalty platform',
    description:
      'Customer loyalty card for Kinton Ramen — visits, rewards and QR check-in, live in production.',
    technologies: ['React', 'Node.js', 'Prisma', 'MongoDB'],
    githubUrl: 'https://github.com/vitorlatorraca/KintonManager',
    demoUrl: 'https://kinton-loyalty.vercel.app/',
    image: KintonImage,
    videos: [
      {
        title: 'Kinton Loyalty - Demo',
        url: '/videos/kinton-manager-demo.mp4',
        type: 'local',
        description: 'Complete demonstration of the Kinton Ramen loyalty card.',
      },
    ],
  },
  {
    id: 'tribune',
    year: '2026',
    title: 'Tribune',
    flagship: false,
    category: 'Full-stack product',
    description:
      'The English-football counterpart to Tribuna — a social newspaper experience for English football fans.',
    technologies: ['TypeScript'],
    githubUrl: 'https://github.com/vitorlatorraca/tribune',
  },
  {
    id: 'kinton-manager',
    year: '2025',
    title: 'Kinton Manager',
    flagship: false,
    category: 'Operations tool',
    description:
      'Management app for Kinton Ramen operations, built with TypeScript.',
    technologies: ['TypeScript'],
    githubUrl: 'https://github.com/vitorlatorraca/KintonManager',
    image: KintonManagerImage,
  },
];

const Projects = () => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedProjectVideos, setSelectedProjectVideos] = useState([]);

  return (
    <section className="projects section" id="portfolio">
      <div className="projects__container container">
        <header className="projects__header">
          <span className="section__number">Projects</span>
          <div className="projects__header-row">
            <h2 className="section__title">Selected work</h2>
            <a href="#tribuna" className="projects__see-all">
              Tribuna case study →
            </a>
          </div>
          <p className="projects__lede">
            Business systems by day, products end-to-end — flagship first, then shipping work.
          </p>
        </header>

        <div className="projects__grid">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`project-card ${project.flagship ? 'project-card--featured' : ''}`}
            >
              <a
                href={project.caseStudy || project.demoUrl || project.githubUrl}
                target={project.caseStudy ? undefined : '_blank'}
                rel={project.caseStudy ? undefined : 'noopener noreferrer'}
                className="project-card__media media-frame media-frame--mat"
                aria-label={`Open ${project.title}`}
              >
                {project.image ? (
                  <img src={project.image} alt={project.title} />
                ) : (
                  <span className="project-card__placeholder" aria-hidden="true">
                    {project.title}
                  </span>
                )}
                {project.flagship && (
                  <span className="project-card__badge">Featured</span>
                )}
              </a>

              <div className="project-card__body">
                <div className="project-card__top">
                  <h3 className="project-card__title">{project.title}</h3>
                  <span className="project-card__year">{project.year}</span>
                </div>
                <p className="project-card__category">{project.category}</p>
                <p className="project-card__desc">{project.description}</p>
                <ul className="project-card__tech">
                  {project.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className="project-card__links">
                  {project.caseStudy && (
                    <a href={project.caseStudy}>case study →</a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github ↗
                  </a>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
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
                    >
                      watch demo
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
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
