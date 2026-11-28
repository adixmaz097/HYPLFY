"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import BrandWordmark from "./brand-wordmark";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.18 } },
};
const itemVariants = {
  hidden: { opacity: 0, x: -28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
};

const mobileLinks = [
  { label: "Product", href: "#product" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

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
      if (event.key === "Escape") {
        setDevOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    setDevOpen(false);
  }

  return (
    <>
      <nav className="nav-links" aria-label="Main navigation">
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
      <motion.button className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu" whileTap={{ scale: 0.85 }}><i></i><i></i></motion.button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-panel" key="mobile-panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} role="dialog" aria-modal="true" aria-label="Site menu">
            <motion.div className="mp-sheet" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ duration: 0.45, ease: EASE }}>
              <div className="mp-top">
                <a className="brand mp-brand" href="#top" onClick={closeMenu} aria-label="HyprVector home"><span className="brand-mark"><Image className="brand-logo" src="/images/hyprvector-mark.png" alt="" width={34} height={30} priority /></span><BrandWordmark /></a>
                <button type="button" className="mp-close" onClick={closeMenu} aria-label="Close menu"><span aria-hidden="true">×</span></button>
              </div>

              <motion.nav className="mp-links" aria-label="Mobile navigation" variants={listVariants} initial="hidden" animate="show">
                {mobileLinks.map((link) => (
                  <motion.a key={link.label} variants={itemVariants} href={link.href} onClick={closeMenu}>{link.label}<span className="mp-arrow" aria-hidden="true">→</span></motion.a>
                ))}

                <motion.div variants={itemVariants} className="mp-dev-wrap">
                  <button type="button" className={devOpen ? "mp-dev-btn open" : "mp-dev-btn"} aria-expanded={devOpen} onClick={() => setDevOpen((v) => !v)}>
                    Developer <span className="mp-chev" aria-hidden="true">▾</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {devOpen && (
                      <motion.div className="mp-sub" key="mp-sub" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.32, ease: EASE }}>
                        <a href="#product" onClick={closeMenu}><strong>Quickstart</strong><small>4 lines to your first query</small></a>
                        <a href="https://github.com/adixmaz097/HYPLFY" target="_blank" rel="noreferrer" onClick={closeMenu}><strong>GitHub</strong><small>SDKs & examples</small></a>
                        <a href="#" onClick={(e) => e.preventDefault()} aria-disabled="true"><strong>Documentation</strong><span className="dev-soon">SOON</span></a>
                        <a href="#" onClick={(e) => e.preventDefault()} aria-disabled="true"><strong>API Reference</strong><span className="dev-soon">SOON</span></a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.a variants={itemVariants} href="#contact" onClick={closeMenu}>Contact<span className="mp-arrow" aria-hidden="true">→</span></motion.a>
              </motion.nav>

              <div className="mp-foot">
                <a className="mp-cta" href="#contact" onClick={closeMenu}><span>Get started</span><Arrow diagonal /></a>
                <a className="mp-mail" href="mailto:hello@hyprvector.com">hello@hyprvector.com</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
