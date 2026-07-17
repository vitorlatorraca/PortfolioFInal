import React, { useEffect, useState } from "react";
import "./header.css";
import ThemeToggle from "./ThemeToggle";
import useScrollSpy from "../../hooks/useScrollSpy";

const NAV_SECTIONS = ['home', 'portfolio', 'tribuna', 'about', 'contact'];

const Header = () => {
    const [Toggle, showMenu] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const activeSection = useScrollSpy(NAV_SECTIONS);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const linkClass = (id, extra = '') => {
        const isActive = activeSection === id;
        return `nav__link ${extra} ${isActive ? 'nav__link--active' : ''}`.trim();
    };

    return (
        <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
            <nav className="nav container">
                <a href="#home" className="nav__logo">
                    Vitor<span className="nav__logo-mark">.</span>
                </a>

                <div className={Toggle ? "nav__menu show-menu" : "nav__menu"}>
                    <ul className="nav__list">
                        <li className="nav__item">
                            <a href="#home" className={linkClass('home')} onClick={() => showMenu(false)}>
                                Home
                            </a>
                        </li>

                        <li className="nav__item">
                            <a href="#portfolio" className={linkClass('portfolio', 'nav__link--section')} onClick={() => showMenu(false)}>
                                Work
                            </a>
                        </li>

                        <li className="nav__item">
                            <a href="#tribuna" className={linkClass('tribuna', 'nav__link--section')} onClick={() => showMenu(false)}>
                                Tribuna
                            </a>
                        </li>

                        <li className="nav__item">
                            <a href="#about" className={linkClass('about', 'nav__link--section')} onClick={() => showMenu(false)}>
                                About
                            </a>
                        </li>

                        <li className="nav__item nav__item--cta">
                            <a
                                href="#contact"
                                className={`nav__cta ${activeSection === 'contact' ? 'nav__cta--active' : ''}`}
                                onClick={() => showMenu(false)}
                            >
                                Contact
                            </a>
                        </li>
                    </ul>

                    <i className="uil uil-times nav__close" onClick={() => showMenu(!Toggle)} aria-label="Close menu"></i>
                </div>

                <div className="nav__actions">
                    <ThemeToggle />
                    <button
                        type="button"
                        className="nav__toggle"
                        onClick={() => showMenu(!Toggle)}
                        aria-label="Toggle menu"
                    >
                        <i className="uil uil-apps"></i>
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Header;
