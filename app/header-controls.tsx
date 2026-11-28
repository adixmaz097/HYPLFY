"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function HeaderControls() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [devOpen, setDevOpen] = useState(false);
  const devRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("site-header");
      if (el) el.classList.toggle("scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (event: MouseEvent) => {
      if (devRef.current && !devRef.current.contains(event.target as Node)) setDevOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDevOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
    setDevOpen(false);
  }

  return (
    <>
      <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        <motion.a onClick={closeMenu} href="#product" whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 400, damping: 22 }}>Product</motion.a>
        <motion.a onClick={closeMenu} href="#pricing" whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 400, damping: 22 }}>Pricing</motion.a>
        <motion.a onClick={closeMenu} href="#about" whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 400, damping: 22 }}>About</motion.a>

        <div className={devOpen ? "nav-item open" : "nav-item"} ref={devRef}>
          <button type="button" className="nav-dev-btn" aria-haspopup="true" aria-expanded={devOpen} onClick={() => setDevOpen((v) => !v)}>
            Developer
          </button>
          <div className="nav-dropdown" role="menu" aria-label="Developer resources">
            <a role="menuitem" href="#product" onClick={closeMenu}><span className="dev-meta"><strong>Quickstart</strong><small>4 lines to your first vector query</small></span><span className="dev-arrow" aria-hidden="true">→</span></a>
            <a role="menuitem" href="https://github.com/adixmaz097/HYPLFY" target="_blank" rel="noreferrer" onClick={closeMenu}><span className="dev-meta"><strong>GitHub</strong><small>Open-source SDKs & examples</small></span><span className="dev-arrow" aria-hidden="true">↗</span></a>
            <a role="menuitem" href="#" onClick={(e) => e.preventDefault()} aria-disabled="true"><span className="dev-meta"><strong>Documentation</strong><small>Guides, concepts & best practices</small></span><span className="dev-soon">SOON</span></a>
            <a role="menuitem" href="#" onClick={(e) => e.preventDefault()} aria-disabled="true"><span className="dev-meta"><strong>API Reference</strong><small>REST + client libraries, fully typed</small></span><span className="dev-soon">SOON</span></a>
          </div>
        </div>

        <motion.a onClick={closeMenu} href="#contact" whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 400, damping: 22 }}>Contact</motion.a>
      </nav>
      <div className="nav-actions">
        <a className="contact-link" href="#contact"><span>Get started</span><Arrow diagonal /></a>
      </div>
      <motion.button className={menuOpen ? "menu-toggle active" : "menu-toggle"} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" whileTap={{ scale: 0.85 }}><i></i><i></i></motion.button>
    </>
  );
}
