import React, { useEffect, useState } from "react";
import "./App.css";
import tribunaFeed from "./assets/tribuna-feed.png";
import tribunaVaiEVem from "./assets/tribuna-vai-e-vem.png";
import tribunaMeuTime from "./assets/tribuna-meu-time.png";
import { tribunaShot, tribuneShot, kintonLoyaltyShot, kintonManagerShot } from "./screenshots";
import cv from "./assets/Vitor-Latorraca.pdf";

const EMAIL = "vitorlatorraca5@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/vitor-latorraca";
const GITHUB = "https://github.com/vitorlatorraca";

const PROJECTS = [
  {
    index: "01",
    title: "Tribuna",
    kind: "Brazilian football — social newspaper",
    year: "2025 — now",
    description:
      "The newspaper that talks: social feed, Meu Clube overview, transfer market (Vai e Vem), TransferReality squad building, rumours validated by fans and a public feed-ranking law — installable as an app.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "PWA"],
    live: "https://atribuna.vercel.app",
    code: "https://github.com/vitorlatorraca/futtwitter",
    image: tribunaShot,
    imageAlt: "Tribuna social feed",
    extraImages: [tribunaVaiEVem, tribunaMeuTime],
  },
  {
    index: "02",
    title: "Tribune",
    kind: "English football — social newspaper",
    year: "2026 — now",
    description:
      "Tribuna's sibling for English football — not a translation, a second product: app-first hub, social feed and a complete transfers page, sharing the core without sharing the culture.",
    stack: ["TypeScript", "React", "Node.js"],
    live: "https://tribune-umber.vercel.app",
    code: "https://github.com/vitorlatorraca/tribune",
    image: tribuneShot,
    imageAlt: "Tribune production landing page",
  },
  {
    index: "03",
    title: "Kinton Loyalty",
    kind: "Loyalty platform — Kinton Ramen",
    year: "2025",
    description:
      "A digital loyalty card for Kinton Ramen customers: visits, rewards and QR check-in, live in production.",
    stack: ["React", "Node.js", "QR check-in"],
    live: "https://kinton-loyalty.vercel.app",
    image: kintonLoyaltyShot,
    imageAlt: "Kinton Loyalty app",
  },
  {
    index: "04",
    title: "Kinton Manager",
    kind: "Operations tool — Kinton Ramen",
    year: "2025",
    description:
      "The management side of the Kinton platform: day-to-day restaurant operations in one TypeScript app.",
    stack: ["TypeScript", "React", "Node.js"],
    live: "https://kinton-manager.vercel.app",
    code: "https://github.com/vitorlatorraca/KintonManager",
    image: kintonManagerShot,
    imageAlt: "Kinton Manager app",
  },
];

const SYSTEMS = [
  {
    index: "A",
    title: "Power BI",
    tag: "Strongest suit",
    body: "Reports and dashboards for executive, production and sales audiences — including a Sales Overview covering Canada and US sales — plus administration of the workspaces and semantic models behind them.",
    items: ["Dashboards & reports", "Semantic models", "Workspace administration"],
  },
  {
    index: "B",
    title: "Epicor Kinetic",
    tag: "ERP",
    body: "Administration and support of the ERP the business runs on: BAQs that answer operational questions and Application Studio customizations that fit the system to the process.",
    items: ["BAQ Designer", "Application Studio", "ERP support"],
  },
  {
    index: "C",
    title: "Microsoft 365",
    tag: "Power Platform",
    body: "Power Apps, Power Automate and SharePoint solutions that replace manual routines — forms, approvals and rollovers that used to live in inboxes and spreadsheets.",
    items: ["Power Apps", "Power Automate", "SharePoint"],
  },
];

const EXPERIENCE = [
  {
    period: "Sep 2026 — now",
    role: "IT Business Systems Analyst",
    place: "Polytarp Products · Toronto",
    detail:
      "Power BI, Epicor Kinetic and Microsoft 365 / Power Platform for a B2B manufacturer of polyethylene films and bags.",
  },
  {
    period: "2025 — now",
    role: "Full-stack product builder",
    place: "Tribuna · Tribune · Kinton",
    detail:
      "Designing, building and shipping web products end to end with React, TypeScript and Node.js.",
  },
  {
    period: "2023 — 2025",
    role: "Computer Programming diploma",
    place: "Georgian College · Ontario",
    detail: "Dean's List in 2024. Before tech: a law degree in Brazil and co-founding a delivery business.",
  },
];

const STACK = [
  "Power BI",
  "Epicor Kinetic",
  "Power Apps",
  "Power Automate",
  "SharePoint",
  "React",
  "TypeScript",
  "Node.js",
  "SQL",
  "Git",
];

function useTorontoTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-CA", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "America/Toronto",
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const Arrow = () => (
  <span className="arrow" aria-hidden="true">
    ↗
  </span>
);

export default function App() {
  const torontoTime = useTorontoTime();
  useReveal();

  return (
    <div className="page">
      <a className="skip" href="#work">
        Skip to work
      </a>

      <header className="nav">
        <a className="nav__brand" href="#top" aria-label="Vitor Latorraca — home">
          VL<span className="nav__dot">.</span>
        </a>
        <nav className="nav__links" aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#systems">Systems</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <p className="nav__meta">
          Toronto{torontoTime ? ` — ${torontoTime}` : ""}
        </p>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="hero__text">
            <p className="eyebrow" data-reveal>
              IT Business Systems Analyst — Polytarp Products
            </p>
            <h1 className="hero__title" data-reveal>
              Vitor Latorraca
              <span className="hero__statement">Business systems, built like products.</span>
            </h1>
            <p className="hero__lede" data-reveal>
              I turn business data and processes into systems people actually
              use — <strong>Power BI</strong> dashboards,{" "}
              <strong>Epicor Kinetic</strong> and{" "}
              <strong>Power Platform</strong> solutions by day, and shipped web
              products with React, TypeScript and Node.js.
            </p>
            <div className="hero__actions" data-reveal>
              <a className="btn btn--solid" href="#work">
                Selected work <span aria-hidden="true">↓</span>
              </a>
              <a className="btn" href={cv} download>
                Download CV
              </a>
            </div>
          </div>
          <aside className="hero__index" data-reveal aria-label="Index">
            <p><span>Currently</span>Polytarp Products, Toronto</p>
            <p><span>Focus</span>BI · ERP · Power Platform</p>
            <p><span>Also</span>Tribuna · Tribune · Kinton</p>
            <p><span>Languages</span>PT · EN · ES · FR learning</p>
          </aside>
        </section>

        <section className="proof" aria-label="Proof points">
          {[
            ["4", "Power BI workspaces administered"],
            ["CA + US", "Sales Overview coverage"],
            ["2", "football products in production"],
            ["Dean's List", "Georgian College, 2024"],
          ].map(([big, small]) => (
            <div className="proof__item" key={small} data-reveal>
              <strong>{big}</strong>
              <span>{small}</span>
            </div>
          ))}
        </section>


        {/* ---------- Work ---------- */}
        <section className="section" id="work">
          <header className="section__head" data-reveal>
            <p className="eyebrow">01 — Selected work</p>
            <h2>Products, live in production.</h2>
          </header>

          <div className="projects">
            {PROJECTS.map((project) => (
              <article className="project" key={project.title} data-reveal>
                <a
                  className="project__media"
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} — open live site`}
                >
                  {project.image ? (
                    <img src={project.image} alt={project.imageAlt} loading="lazy" />
                  ) : (
                    <span className="project__wordmark" aria-hidden="true">
                      {project.wordmark}
                    </span>
                  )}
                  <span className="project__visit">
                    Visit live <Arrow />
                  </span>
                </a>
                <div className="project__body">
                  <p className="project__meta">
                    <span>{project.index}</span>
                    <span>{project.year}</span>
                  </p>
                  <h3 className="project__title">{project.title}</h3>
                  <p className="project__kind">{project.kind}</p>
                  <p className="project__desc">{project.description}</p>
                  {project.extraImages && (
                    <div className="project__thumbs" aria-hidden="true">
                      {project.extraImages.map((src) => (
                        <img key={src} src={src} alt="" loading="lazy" />
                      ))}
                    </div>
                  )}
                  <ul className="tags">
                    {project.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  <p className="project__links">
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      Live site <Arrow />
                    </a>
                    {project.code && (
                      <a href={project.code} target="_blank" rel="noopener noreferrer">
                        GitHub <Arrow />
                      </a>
                    )}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Systems ---------- */}
        <section className="section section--dark" id="systems">
          <header className="section__head" data-reveal>
            <p className="eyebrow">02 — At Polytarp Products</p>
            <h2>Business systems, clearly presented.</h2>
            <p className="section__lede">
              Toronto-based IT Business Systems Analyst since September 2026.
              Three systems, one job: make the business easier to see and
              easier to run.
            </p>
          </header>
          <div className="systems">
            {SYSTEMS.map((system) => (
              <article className="system" key={system.title} data-reveal>
                <p className="system__meta">
                  <span>{system.index}</span>
                  <span>{system.tag}</span>
                </p>
                <h3>{system.title}</h3>
                <p className="system__body">{system.body}</p>
                <ul className="system__items">
                  {system.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section className="section" id="about">
          <header className="section__head" data-reveal>
            <p className="eyebrow">03 — About</p>
            <h2>From Vitória to Toronto.</h2>
          </header>
          <div className="about">
            <div className="about__text" data-reveal>
              <p>
                Brazilian, living in Toronto. I came to tech through a
                Computer Programming diploma at Georgian College, after a law
                degree and co-founding a delivery business back home — which
                is probably why I care as much about the process as the code.
              </p>
              <p>
                Today I split my time between business systems at Polytarp
                Products and building products of my own. I work in English and Portuguese, speak intermediate Spanish, and I'm learning French.
              </p>
              <a className="btn" href={cv} download>
                Download CV <span aria-hidden="true">↓</span>
              </a>
            </div>
            <ol className="timeline" data-reveal>
              {EXPERIENCE.map((item) => (
                <li key={item.role}>
                  <p className="timeline__period">{item.period}</p>
                  <div>
                    <h3>{item.role}</h3>
                    <p className="timeline__place">{item.place}</p>
                    <p className="timeline__detail">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section className="section contact" id="contact">
          <p className="eyebrow" data-reveal>
            04 — Contact
          </p>
          <h2 className="contact__title" data-reveal>
            Let's talk
            <br />
            systems &amp; products.
          </h2>
          <a className="contact__email" href={`mailto:${EMAIL}`} data-reveal>
            {EMAIL} <Arrow />
          </a>
          <ul className="contact__links" data-reveal>
            <li>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                LinkedIn <Arrow />
              </a>
            </li>
            <li>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                GitHub <Arrow />
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/vitorlatorraca"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram <Arrow />
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Vitor Latorraca</p>
        <p>Toronto, Canada — built with React</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
