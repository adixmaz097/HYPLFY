import Image from "next/image";
import HeaderControls from "./header-controls";

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;

const services = [
  { number: "01", icon: "⌘", title: "Web development", text: "Fast, accessible websites that make your brand impossible to ignore. Built to scale, designed to convert.", tags: ["Next.js", "E-commerce", "Web apps"] },
  { number: "02", icon: "◉", title: "Mobile experiences", text: "Intuitive iOS and Android products that bring your best ideas right into your customers’ hands.", tags: ["iOS & Android", "Product design", "MVP"] },
  { number: "03", icon: "✳", title: "Product & strategy", text: "From the first sketch to launch day, we turn complex challenges into products people love using.", tags: ["UX / UI", "Prototyping", "Strategy"] },
];

export default function Home() {
  return (
    <main id="top" className="site">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="HyprVector home"><span className="brand-mark"><Image className="brand-logo" src="/images/hyprvector-logo.png" alt="" width={44} height={44} priority /></span><span>Hypr<span className="brand-light">Vector</span></span></a>
        <HeaderControls />
      </header>

      <section id="home" className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow light-eyebrow"><span className="pulse" /> Independent digital studio <span className="eyebrow-line" /></div>
          <h1>Make your<br />next move <em>matter.</em></h1>
          <div className="hero-bottom"><p>We build digital experiences that help ambitious businesses move forward — with clarity, craft, and a little bit of magic.</p><a className="button button-lime" href="#services">Explore what we do <Arrow /></a></div>
        </div>
        <div className="hero-index"><span>01 / 04</span><span className="index-line" /><span>Ideas into impact</span></div>
        <div className="hero-note">Scroll to explore <span>↓</span></div>
      </section>

      <section className="ticker" aria-label="Our approach"><div className="ticker-track"><span>Design with intent</span><b>✳</b><span>Build with purpose</span><b>✳</b><span>Grow without limits</span><b>✳</b><span>Design with intent</span><b>✳</b><span>Build with purpose</span><b>✳</b><span>Grow without limits</span><b>✳</b></div></section>

      <section id="about" className="intro section-wrap">
        <div className="section-label"><span>01</span> / WHO WE ARE</div>
        <div className="intro-copy"><h2>Good ideas deserve<br />a <em>great</em> digital home.</h2><div className="intro-detail"><p>We’re a team of makers, thinkers, and problem-solvers creating thoughtful digital solutions for people with big ideas. No one-size-fits-all. Just smart collaboration and work that works.</p><a className="text-link" href="#contact">Get to know us <Arrow diagonal /></a></div></div>
        <div className="stats"><div><strong>07<span>+</span></strong><small>years creating</small></div><div><strong>48</strong><small>projects launched</small></div><div><strong>12</strong><small>countries reached</small></div><div className="stat-note">Small team.<br /><em>Big energy.</em></div></div>
        <div className="intro-photo"><img src="/images/about.jpg" alt="Creative team collaborating around a table" /><div className="photo-stamp">Curious<br />by nature <span>✳</span></div></div>
      </section>

      <section id="services" className="services section-wrap">
        <div className="section-heading"><div><div className="section-label"><span>02</span> / HOW WE HELP</div><h2>Built for what’s<br /><em>next.</em></h2></div><p>From first spark to full-scale product, we bring the right people and perspective to every challenge.</p></div>
        <div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="service-top"><span>{service.number} — SERVICE</span><span className="service-icon">{service.icon}</span></div><h3>{service.title}</h3><p>{service.text}</p><div className="tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="#contact" aria-label={`Learn more about ${service.title}`} className="card-arrow"><Arrow diagonal /></a></article>)}</div>
        <div className="services-foot"><span>Not sure what you need? That’s where we come in.</span><a className="text-link" href="#contact">Tell us about it <Arrow diagonal /></a></div>
      </section>

      <section id="work" className="work section-wrap">
        <div className="section-heading work-heading"><div><div className="section-label"><span>03</span> / SELECTED WORK</div><h2>Proof is in<br />the <em>pixels.</em></h2></div><a className="text-link" href="#contact">Have a project in mind? <Arrow diagonal /></a></div>
        <div className="project-grid">
          <a href="#contact" className="project project-wide"><div className="project-image project-app"><img src="/images/app.jpg" alt="Mobile product design in progress"/><span className="project-open"><Arrow diagonal /></span></div><div className="project-meta"><div><h3>Orbit — A clearer way to move</h3><span>Digital product · 2025</span></div><span className="project-type">PRODUCT DESIGN</span></div></a>
          <a href="#contact" className="project project-offset"><div className="project-image project-web"><img src="/images/web.jpg" alt="A bright digital creative studio workspace"/><span className="project-open"><Arrow diagonal /></span></div><div className="project-meta"><div><h3>Form & Field — Built to bloom</h3><span>Brand platform · 2024</span></div><span className="project-type">WEB EXPERIENCE</span></div></a>
        </div>
        <div className="work-bottom"><span>01—02 / A few things we’re proud of</span><a href="#contact" className="button button-dark">Let’s make yours <Arrow /></a></div>
      </section>

      <section className="manifesto"><div className="manifesto-image"><img src="/images/ourwork.jpg" alt="Designers working together on a new idea" /></div><div className="manifesto-copy"><div className="section-label"><span>04</span> / THE DIFFERENCE</div><h2>People first.<br />Always <em>forward.</em></h2><p>The best technology feels human. That’s why we listen closely, sweat the details, and make every decision with the people on the other side of the screen in mind.</p><a className="button button-lime" href="#contact">Meet your new team <Arrow /></a><div className="manifesto-scribble">Good work<br />feels good. <span>↗</span></div></div></section>

      <section className="cta" id="contact"><div className="cta-orbit orbit-one"/><div className="cta-orbit orbit-two"/><div className="section-label"><span>05</span> / YOUR MOVE</div><h2>Let’s make<br />something <em>matter.</em></h2><a className="button button-lime" href="mailto:hello@hyprvector.com">Start a conversation <Arrow diagonal /></a><p>Tell us what you’re dreaming up. We’ll take it from there.</p><div className="cta-doodle">✳</div></section>

      <footer className="footer"><div className="footer-main"><div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark"><Image className="brand-logo" src="/images/hyprvector-logo.png" alt="" width={36} height={36} /></span><span>Hypr<span className="brand-light">Vector</span></span></a><p>Digital in a<br />different dimension.</p></div><div className="footer-col"><span className="footer-title">EXPLORE</span><a href="#services">Services</a><a href="#work">Our work</a><a href="#about">About us</a></div><div className="footer-col"><span className="footer-title">SAY HELLO</span><a href="mailto:hello@hyprvector.com">hello@hyprvector.com</a><a href="#contact">Instagram ↗</a><a href="#contact">LinkedIn ↗</a></div><div className="footer-note">Have a good one.<br /><span>Make it a great one.</span> <b>✳</b></div></div><div className="footer-bottom"><span>© 2025 HyprVector Studio</span><span>Made with intention <b>♥</b></span><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}
