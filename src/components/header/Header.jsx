import React, { useEffect, useState } from "react";
import "./header.css";
import ThemeToggle from "./ThemeToggle";
import useScrollSpy from "../../hooks/useScrollSpy";

const NAV_SECTIONS = ['home', 'portfolio', 'about', 'tribuna', 'contact'];

const Header = () => {
    const [Toggle, showMenu] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const activeSection = useScrollSpy(NAV_SECTIONS);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const linkClass = (id) =>
        `nav__link ${activeSection === id ? 'nav__link--active' : ''}`.trim();

    return (
        <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
            <nav className="nav container">
                <a href="#home" className="nav__logo" aria-label="Vitor home">
                    <span className="nav__logo-orb" aria-hidden="true">V</span>
                </a>

                <div className={Toggle ? "nav__menu show-menu" : "nav__menu"}>
                    <ul className="nav__list">
                        <li className="nav__item">
                            <a href="#portfolio" className={linkClass('portfolio')} onClick={() => showMenu(false)}>
                                Work
                            </a>
                        </li>
                        <li className="nav__item">
                            <a href="#about" className={linkClass('about')} onClick={() => showMenu(false)}>
                                About
                            </a>
                        </li>
                        <li className="nav__item">
                            <a href="#tribuna" className={linkClass('tribuna')} onClick={() => showMenu(false)}>
                                Tribuna
                            </a>
                        </li>
                        <li className="nav__item">
                            <a
                                href="https://www.linkedin.com/in/vitor-latorraca-47430620a"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="nav__link"
                                onClick={() => showMenu(false)}
                            >
                                LinkedIn
                            </a>
                        </li>
                        <li className="nav__item">
                            <a
                                href="https://github.com/vitorlatorraca"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="nav__link"
                                onClick={() => showMenu(false)}
                            >
                                GitHub
                            </a>
                        </li>
                    </ul>

                    <button
                        type="button"
                        className="nav__close"
                        onClick={() => showMenu(false)}
                        aria-label="Close menu"
                    >
                        ×
                    </button>
                </div>

                <div className="nav__actions">
                    <ThemeToggle />
                    <button
                        type="button"
                        className="nav__toggle"
                        onClick={() => showMenu(!Toggle)}
                        aria-label="Toggle menu"
                        aria-expanded={Toggle}
                    >
                        ☰
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Header;
