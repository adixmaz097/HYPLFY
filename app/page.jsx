"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import HeaderControls from "./header-controls";
import BrandWordmark from "./brand-wordmark";
import { Counter } from "./motion";

const Arrow = ({ diagonal = false }) => <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
const Check = () => <span aria-hidden="true" className="check">✓</span>;

const EASE = [0.16, 1, 0.3, 1];
const viewport = { once: true, margin: "-80px" };

const fadeUp = (delay = 0, y = 36) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport,
  transition: { duration: 0.75, delay, ease: EASE },
});

const staggerGrid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 44 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const features = [
  { number: "01", icon: "✦", title: "Built-in AI Embeddings", text: "Send raw text directly and let HyprVector embed and index it in 3.25 ms. Skip external embedding API bills and latency.", tags: ["Built-in AI", "3.25ms", "384-dim"] },
  { number: "02", icon: "↯", title: "High-Speed Vector Search", text: "Low-latency semantic retrieval engineered for RAG apps, chatbots, and AI agents with 97.5% Recall@10 accuracy.", tags: ["Cosine / Dot", "Sub-20ms", "97.5% Recall"] },
  { number: "03", icon: "⌘", title: "One Link, One API Key", text: "Connect any Python, Next.js, or AI agent app in under a minute using a single Base URL and Bearer API key.", tags: ["1 Endpoint", "Bearer Auth", "REST API"] },
  { number: "04", icon: "◈", title: "Rich Metadata Filtering", text: "Combine semantic similarity with exact match, range, must, and must_not payload filters in a single query.", tags: ["must / must_not", "Range", "JSON Payloads"] },
  { number: "05", icon: "⬡", title: "Durable Persistence", text: "Every write is backed by an append-only Write-Ahead Log so your collections and vectors survive restarts cleanly.", tags: ["WAL Persistence", "Disk-Backed", "Reliable"] },
  { number: "06", icon: "◉", title: "Production Security", text: "Strict namespace isolation, payload DoS protection, constant-time API key auth, and high-concurrency throughput.", tags: ["Isolated Spaces", "Bearer Auth", "Rate-Safe"] },
];

const metrics = [
  { value: 3.25, suffix: "ms", decimals: 2, label: "Built-in text embedding" },
  { value: 20, prefix: "<", suffix: "ms", decimals: 0, label: "Live search latency" },
  { value: 97.5, suffix: "%", decimals: 1, label: "Verified Recall@10" },
  { value: 0, prefix: "$", suffix: "", decimals: 0, label: "Free cloud access (no card)" },
];

const plans = [
  {
    name: "Free Cloud",
    blurb: "For developers & AI apps",
    price: "$0",
    cadence: "/ month",
    cta: "Get Free API Key",
    featured: false,
    features: ["50,000 Vectors", "Built-in AI Embeddings", "10,000 Queries / day", "Private Isolated Collections", "No Credit Card Required"],
  },
  {
    name: "Pro",
    blurb: "Production Scale",
    price: "Soon",
    cadence: "launching soon",
    cta: "Join Waitlist",
    featured: true,
    features: ["1M+ Vectors", "Custom Retention & Backups", "Higher Rate Limits", "Priority Support"],
  },
  {
    name: "Dedicated / Enterprise",
    blurb: "Custom Deployment",
    price: "Custom",
    cadence: "talk to us",
    cta: "Talk to Sales",
    featured: false,
    features: ["Dedicated Cloud Instance", "Custom Vector Capacity", "Private Networking", "Direct Engineering Support"],
  },
];

const useCases = ["RAG pipelines", "Semantic search", "Recommendations", "Anomaly detection", "Image retrieval", "Chatbot memory"];
const tickerItems = ["3.25ms Built-in Embeddings", "Sub-20ms Vector Search", "97.5% Recall@10", "1 Link + 1 API Key", "No External Embedder Needed"];

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
    <main id="top" className="site">
      <header id="site-header" className="topbar">
        <a className="brand" href="#top" aria-label="HyprVector home"><span className="brand-mark"><Image className="brand-logo" src="/images/hyprvector-mark.png" alt="" width={44} height={44} priority /></span><BrandWordmark /></a>
        <HeaderControls />
      </header>

      <section id="home" className="hero">
        <motion.div className="hero-image" initial={{ scale: 1.14, opacity: 0.5 }} animate={{ scale: 1.003, opacity: 1 }} transition={{ duration: 1.9, ease: EASE }} />
        <div className="hero-shade" />
        <div className="hero-content">
          <motion.div className="eyebrow light-eyebrow" initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.35, ease: EASE }}><span className="pulse" /> Cloud Vector Database · Built-in AI <span className="eyebrow-line" /></motion.div>
          <motion.h1 initial={{ opacity: 0, y: 64 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.45, ease: EASE }}>Find anything in<br />a <em>different</em> dimension.</motion.h1>
          <motion.div className="hero-bottom" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.65, ease: EASE }}><p>HyprVector combines vector storage and built-in Artificial Intelligence (AI) embeddings behind one API link and key — retrieve grounded context in milliseconds.</p><a className="button button-lime hero-cta" href="#contact">Get Free API Key <Arrow /></a></motion.div>
        </div>
        <motion.div className="hero-index" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.1, delay: 1.0 }}><span>Built-in Embeddings</span><span className="index-line" /><span>3.25ms Embed · 97.5% Recall</span></motion.div>
        <motion.div className="hero-note" initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ duration: 1.1, delay: 1.15 }}>Scroll to explore <span className="scroll-bounce">↓</span></motion.div>
      </section>

      <section className="ticker" aria-label="What HyprVector does"><div className="ticker-track">{[...tickerItems, ...tickerItems].map((item, i) => <span key={i} className="ticker-item"><b>•</b> {item}</span>)}</div></section>

      <section id="product" className="services section-wrap">
        <div className="section-heading"><motion.div {...fadeUp()}><div className="section-label"><span>01</span> / PRODUCT</div><h2>One database,<br />every <em>dimension.</em></h2></motion.div><motion.p {...fadeUp(0.12)}>Everything your AI stack needs to retrieve the right context — fast, fresh, and at any scale.</motion.p></div>
        <motion.div className="service-grid" variants={staggerGrid} initial="hidden" whileInView="show" viewport={viewport}>{features.map((feature) => <motion.article className="service-card" key={feature.number} variants={staggerItem}><div className="service-top"><span>{feature.number} — FEATURE</span><span className="service-icon">{feature.icon}</span></div><h3>{feature.title}</h3><p>{feature.text}</p><div className="tags">{feature.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="#contact" aria-label={`Learn more about ${feature.title}`} className="card-arrow"><Arrow diagonal /></a></motion.article>)}</motion.div>

        <div className="quickstart">
          <motion.div className="quickstart-copy" {...fadeUp(0.05)}>
            <div className="section-label"><span>02</span> / 4 LINES TO SEARCH</div>
            <h3>Semantic search before your<br />coffee <em>gets cold.</em></h3>
            <p>Send raw text — HyprVector embeds it with built-in AI, indexes it, and answers in milliseconds. One Base URL, one Bearer key, zero external embedder — from Python, Next.js, or any AI agent.</p>
            <div className="use-cases">{useCases.map((useCase) => <span key={useCase}>{useCase}</span>)}</div>
            <a className="text-link" href="#contact">Read the docs <Arrow diagonal /></a>
          </motion.div>
          <motion.div className="code-window" role="img" aria-label="Python quickstart: upsert vectors and query HyprVector" initial={{ opacity: 0, x: 72, rotate: 1.5 }} whileInView={{ opacity: 1, x: 0, rotate: 0 }} viewport={viewport} transition={{ duration: 0.9, delay: 0.15, ease: EASE }}>
            <div className="code-titlebar"><span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" /><span className="code-filename">quickstart.py</span></div>
            <pre className="code-body"><code><span className="c-com"># raw-text upsert & search — zero external embedder</span>{"\n"}<span className="c-kw">import</span> requests{"\n\n"}API = <span className="c-str">"https://api.hyprvector.com/v1"</span>{"\n"}HEADERS = {"{"}<span className="c-str">"Authorization"</span>: <span className="c-str">"Bearer hv_your_api_key"</span>{"}"}{"\n\n"}requests.put(<span className="c-str">f"{"{"}API{"}"}/collections/docs/points"</span>, headers=HEADERS,{"\n"}            json={"{"}<span className="c-str">"points"</span>: [{"{"}<span className="c-str">"id"</span>: <span className="c-str">"1"</span>, <span className="c-str">"text"</span>: <span className="c-str">"HyprVector embeds and searches in milliseconds"</span>{"}"}]{"}"}){"\n\n"}res = requests.post(<span className="c-str">f"{"{"}API{"}"}/collections/docs/points/search"</span>, headers=HEADERS,{"\n"}             json={"{"}<span className="c-str">"text"</span>: <span className="c-str">"fast vector search"</span>, <span className="c-str">"limit"</span>: <span className="c-num">5</span>{"}"})</code><span className="caret">▋</span></pre>
          </motion.div>
        </div>

        <motion.div className="metrics" {...fadeUp(0.1)}>{metrics.map((metric) => <div className="metric" key={metric.label}><strong><Counter value={metric.value} suffix={metric.suffix} prefix={metric.prefix ?? ""} decimals={metric.decimals} /></strong><small>{metric.label}</small></div>)}</motion.div>
      </section>

      <section id="pricing" className="pricing section-wrap">
        <div className="section-heading"><motion.div {...fadeUp()}><div className="section-label"><span>03</span> / PRICING</div><h2>Scale at the speed<br />of <em>thought.</em></h2></motion.div><motion.p {...fadeUp(0.12)}>Start free — no card required. Pro launches soon for production scale.</motion.p></div>
        <motion.div className="pricing-grid" variants={staggerGrid} initial="hidden" whileInView="show" viewport={viewport}>
          {plans.map((plan) => (
            <motion.article className={plan.featured ? "price-card popular" : "price-card"} key={plan.name} variants={staggerItem}>
              {plan.featured && <span className="popular-badge">COMING SOON</span>}
              <h3>{plan.name}</h3>
              <p className="price-blurb">{plan.blurb}</p>
              <div className="price-row"><strong>{plan.price}</strong><span>{plan.cadence}</span></div>
              <ul className="price-features">{plan.features.map((feature) => <li key={feature}><Check /> {feature}</li>)}</ul>
              <a className={plan.featured ? "button button-lime price-cta" : "button button-ghost price-cta"} href="#contact">{plan.cta} <Arrow /></a>
            </motion.article>
          ))}
        </motion.div>
        <motion.p className="pricing-note" {...fadeUp(0.15)}>Free Cloud stays free forever · Pro launches soon · Dedicated/Enterprise for custom deployments <a className="text-link inline-link" href="#contact">Talk to us <Arrow diagonal /></a></motion.p>
      </section>

      <section id="about" className="intro section-wrap">
        <motion.div className="section-label" {...fadeUp()}><span>04</span> / ABOUT US</motion.div>
        <div className="intro-copy"><motion.h2 {...fadeUp(0.05)}>Built by engineers,<br />for <em>engineers.</em></motion.h2><motion.div className="intro-detail" {...fadeUp(0.15)}><p>HyprVector started with one observation: AI apps hallucinate when their context goes stale. We’re building the retrieval layer we always wanted — fast, open, and developer-first. Every number below is measured on our live API.</p><a className="text-link" href="#contact">Join the journey <Arrow diagonal /></a></motion.div><motion.div className="benchmarks" {...fadeUp(0.22)}>
            <div className="benchmarks-title"><span className="bench-dot" /> Verified Benchmarks — Live API</div>
            <ul className="bench-rows">
              <li><span className="bench-name">100K Vectors<small>(Live API)</small></span><span className="bench-val">19.7 ms avg <em>·</em> <b>97.5%</b> Recall@10</span></li>
              <li><span className="bench-name">1M Vectors<small>(Scale)</small></span><span className="bench-val">26.8 ms avg <em>·</em> <b>94.0%</b> Recall@10</span></li>
              <li><span className="bench-name">Built-in AI<small>(Embedder)</small></span><span className="bench-val"><b>3.25 ms</b> per query</span></li>
            </ul>
          </motion.div></div>
        <motion.div className="stats" {...fadeUp(0.2)}><div><strong><Counter value={100} suffix="%" /></strong><small>open-source SDKs — Python, TypeScript, Go & Rust</small></div><div><strong><Counter value={8} suffix="ms" /></strong><small>p99 vector query latency target — measured, not imagined</small></div><div><strong><Counter value={0} prefix="$" /></strong><small>to start — free tier, no credit card required</small></div><div className="stat-note">Day one.<br /><em>Built to last.</em></div></motion.div>
        <motion.div className="intro-photo" initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} viewport={viewport} transition={{ duration: 1, delay: 0.15, ease: EASE }}><img src="/images/about.jpg" alt="The HyprVector team mapping out retrieval architecture together" /><div className="photo-stamp">Built with<br />intention <span>✳</span></div></motion.div>
      </section>

      <section className="manifesto">
        <motion.div className="manifesto-image" initial={{ opacity: 0, x: -70 }} whileInView={{ opacity: 1, x: 0 }} viewport={viewport} transition={{ duration: 0.9, ease: EASE }}><img src="/images/ourwork.jpg" alt="HyprVector office overlooking the city at sunset" /></motion.div>
        <div className="manifesto-copy"><motion.div className="section-label" {...fadeUp(0.05)}><span>05</span> / WHY WE EXIST</motion.div><motion.h2 {...fadeUp(0.12)}>AI deserves<br />better <em>memory.</em></motion.h2><motion.p {...fadeUp(0.2)}>Models hallucinate when context goes stale. HyprVector gives every model fresh, permissioned, retrieval-grounded knowledge — so answers stay accurate while your data keeps changing.</motion.p><motion.div {...fadeUp(0.28)}><a className="button button-lime" href="#contact">Read our manifesto <Arrow /></a></motion.div><div className="manifesto-scribble">Memory is<br />a feature. <span>↗</span></div></div>
      </section>

      <section className="cta" id="contact">
        <div className="cta-orbit orbit-one"/><div className="cta-orbit orbit-two"/>
        <motion.div className="section-label" {...fadeUp()}><span>06</span> / YOUR MOVE</motion.div>
        <motion.h2 {...fadeUp(0.08)}>Launch your first<br />index in <em>minutes.</em></motion.h2>
        <motion.div {...fadeUp(0.18)}><a className="button button-lime pulse-glow" href="mailto:hello@hyprvector.com">Get started free <Arrow diagonal /></a></motion.div>
        <motion.p {...fadeUp(0.26)}>Spin up your collection and query with built-in Artificial Intelligence (AI) in under a minute.</motion.p>
        <div className="cta-doodle">✳</div>
      </section>

      <footer className="footer"><div className="footer-main"><div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark"><Image className="brand-logo" src="/images/hyprvector-mark.png" alt="" width={36} height={36} /></span><BrandWordmark /></a><p>Vector search in<br />a different dimension.</p></div><div className="footer-col"><span className="footer-title">EXPLORE</span><a href="#product">Product</a><a href="#pricing">Pricing</a><a href="#about">About</a></div><div className="footer-col"><span className="footer-title">SAY HELLO</span><a href="mailto:hello@hyprvector.com">hello@hyprvector.com</a><a href="#contact">Docs ↗</a><a href="#contact">GitHub ↗</a></div><div className="footer-note">Have a good build.<br /><span>Make it a great one.</span> <b>✳</b></div></div><div className="footer-bottom"><span>© 2026 HyprVector Inc.</span><span>Made with intention <b>♥</b></span><a href="#top">Back to top ↑</a></div></footer>
    </main>
    </MotionConfig>
  );
}
