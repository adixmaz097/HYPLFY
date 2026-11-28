"use client";

import { useState } from "react";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function HeaderControls() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  function toggleTheme() {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle("dark-mode", nextDark);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        <a onClick={closeMenu} href="#services">Services</a>
        <a onClick={closeMenu} href="#work">Our work</a>
        <a onClick={closeMenu} href="#about">About</a>
        <a className="mobile-contact" onClick={closeMenu} href="#contact">Let’s talk <Arrow diagonal /></a>
      </nav>
      <div className="nav-actions">
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme">{dark ? "☼" : "◐"}</button>
        <a className="contact-link" href="#contact">Let’s talk <Arrow diagonal /></a>
      </div>
      <button className={menuOpen ? "menu-toggle active" : "menu-toggle"} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><i></i><i></i></button>
    </>
  );
}
