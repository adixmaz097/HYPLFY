"use client";

import Image from "next/image";
import { motion, MotionConfig, type Variants } from "framer-motion";
import HeaderControls from "./header-controls";
import BrandWordmark from "./brand-wordmark";
import { Counter } from "./motion";

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
const Check = () => <span aria-hidden="true" className="check">✓</span>;

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const viewport = { once: true, margin: "-80px" } as const;

const fadeUp = (delay = 0, y = 36) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport,
  transition: { duration: 0.75, delay, ease: EASE },
});

const staggerGrid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 44 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const features = [
  { number: "01", icon: "◎", title: "Vector search", text: "HNSW and IVF-PQ indexes return sub-10ms similarity at 95%+ recall — across cosine, dot-product, and Euclidean distance.", tags: ["HNSW", "IVF-PQ", "Cosine · Dot · L2"] },
  { number: "02", icon: "⊕", title: "Hybrid search", text: "Fuse dense embeddings with BM25 keyword matching in a single query, then re-rank for the best of both worlds.", tags: ["Dense + sparse", "RRF fusion", "Re-ranking"] },
  { number: "03", icon: "◈", title: "Metadata filtering", text: "Pre-filter with exact-match, range, and geo predicates. Namespaces give every tenant isolated, permission-aware retrieval.", tags: ["Namespaces", "Pre-filtering", "RBAC"] },
  { number: "04", icon: "↯", title: "Real-time upserts", text: "Stream embeddings in at thousands of vectors per second. Freshly written data is queryable in under a second.", tags: ["Streaming", "CDC sync", "Bulk backfill"] },
  { number: "05", icon: "✦", title: "Enterprise-grade", text: "SOC 2 Type II, encryption at rest and in transit, SSO/SAML, audit logs, and BYOC deployment inside your own VPC.", tags: ["SOC 2", "SSO / SAML", "BYOC"] },
  { number: "06", icon: "⬡", title: "Built for scale", text: "From a notebook prototype to 10B+ vectors — automatic sharding, multi-region replication, and serverless scale-to-zero.", tags: ["Multi-region", "Autoscaling", "10B+ vectors"] },
];

const metrics: { value: number; suffix: string; decimals: number; label: string; prefix?: string }[] = [
  { value: 8, suffix: "ms", decimals: 0, label: "p99 query latency target" },
  { value: 10, suffix: "B+", decimals: 0, label: "vector capacity, by design" },
  { value: 99.99, suffix: "%", decimals: 2, label: "uptime SLA on Enterprise tier" },
  { value: 0, suffix: "", prefix: "$", decimals: 0, label: "to start — free tier forever" },
];

const plans = [
  {
    name: "Starter",
    blurb: "For side projects and first prototypes.",
    price: "$0",
    cadence: "forever",
    cta: "Start free",
    featured: false,
    features: ["1M vectors stored", "2 GB storage", "100K queries / month", "1 namespace", "Community support", "1 shared region"],
  },
  {
    name: "Team",
    blurb: "For production apps shipping to real users.",
    price: "$99",
    cadence: "per month",
    cta: "Start 14-day trial",
    featured: true,
    features: ["100M vectors stored", "50 GB storage", "Unlimited queries", "10 namespaces", "Hybrid search + re-ranking", "99.9% uptime SLA", "SSO / SAML", "Priority email support"],
  },
  {
    name: "Enterprise",
    blurb: "For mission-critical, planet-scale retrieval.",
    price: "Custom",
    cadence: "annual agreement",
    cta: "Talk to sales",
    featured: false,
    features: ["10B+ vectors, dedicated clusters", "BYOC or multi-region VPC", "Unlimited namespaces", "Private endpoints + audit logs", "SOC 2 Type II · HIPAA BAA", "99.99% uptime SLA", "Dedicated TAM + 24/7 support"],
  },
];

const useCases = ["RAG pipelines", "Semantic search", "Recommendations", "Anomaly detection", "Image retrieval", "Chatbot memory"];
const tickerItems = ["Sub-10ms queries", "Hybrid search built-in", "Metadata filtering", "99.99% uptime SLA", "Serverless scale-to-zero"];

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
          <motion.div className="eyebrow light-eyebrow" initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.35, ease: EASE }}><span className="pulse" /> Fully-managed vector database <span className="eyebrow-line" /></motion.div>
          <motion.h1 initial={{ opacity: 0, y: 64 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.45, ease: EASE }}>Find anything in<br />a <em>different</em> dimension.</motion.h1>
          <motion.div className="hero-bottom" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.65, ease: EASE }}><p>HyprVector stores, indexes, and searches billions of embeddings — so your AI answers with fresh, grounded context in milliseconds.</p><a className="button button-lime hero-cta" href="#contact">Start building free <Arrow /></a></motion.div>
        </div>
        <motion.div className="hero-index" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.1, delay: 1.0 }}><span>HNSW · 10B+ vectors</span><span className="index-line" /><span>Sub-10ms retrieval</span></motion.div>
        <motion.div className="hero-note" initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ duration: 1.1, delay: 1.15 }}>Scroll to explore <span className="scroll-bounce">↓</span></motion.div>
      </section>

      <section className="ticker" aria-label="What HyprVector does"><div className="ticker-track">{[...tickerItems, ...tickerItems].map((item, i) => <span key={i} className="ticker-item"><b>✳</b> {item}</span>)}</div></section>

      <section id="product" className="services section-wrap">
        <div className="section-heading"><motion.div {...fadeUp()}><div className="section-label"><span>01</span> / PRODUCT</div><h2>One database,<br />every <em>dimension.</em></h2></motion.div><motion.p {...fadeUp(0.12)}>Everything your AI stack needs to retrieve the right context — fast, fresh, and at any scale.</motion.p></div>
        <motion.div className="service-grid" variants={staggerGrid} initial="hidden" whileInView="show" viewport={viewport}>{features.map((feature) => <motion.article className="service-card" key={feature.number} variants={staggerItem}><div className="service-top"><span>{feature.number} — FEATURE</span><span className="service-icon">{feature.icon}</span></div><h3>{feature.title}</h3><p>{feature.text}</p><div className="tags">{feature.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="#contact" aria-label={`Learn more about ${feature.title}`} className="card-arrow"><Arrow diagonal /></a></motion.article>)}</motion.div>

        <div className="quickstart">
          <motion.div className="quickstart-copy" {...fadeUp(0.05)}>
            <div className="section-label"><span>00</span> / 4 LINES TO SEARCH</div>
            <h3>Semantic search before your<br />coffee <em>gets cold.</em></h3>
            <p>Pipe any embedding into HyprVector and query it instantly — from Python, TypeScript, Go, or Rust. Open-source SDKs, one API key, zero index tuning.</p>
            <div className="use-cases">{useCases.map((useCase) => <span key={useCase}>{useCase}</span>)}</div>
            <a className="text-link" href="#contact">Read the docs <Arrow diagonal /></a>
          </motion.div>
          <motion.div className="code-window" role="img" aria-label="Python quickstart: upsert vectors and query HyprVector" initial={{ opacity: 0, x: 72, rotate: 1.5 }} whileInView={{ opacity: 1, x: 0, rotate: 0 }} viewport={viewport} transition={{ duration: 0.9, delay: 0.15, ease: EASE }}>
            <div className="code-titlebar"><span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" /><span className="code-filename">quickstart.py</span></div>
            <pre className="code-body"><code><span className="c-com"># pip install hyprvector</span>{"\n"}<span className="c-kw">from</span> hyprvector <span className="c-kw">import</span> HyprVector{"\n\n"}db = HyprVector(api_key=<span className="c-str">"hv_live_…"</span>){"\n"}index = db.index(<span className="c-str">"knowledge-base"</span>){"\n\n"}index.upsert([{"\n"}    (<span className="c-str">"vec_001"</span>, embedding, {"{"}<span className="c-str">"source"</span>: <span className="c-str">"docs"</span>{"}"}),{"\n"}]){"\n\n"}hits = index.query(vector=query_vec, top_k=<span className="c-num">5</span>,{"\n"}                      filter={"{"}<span className="c-str">"source"</span>: <span className="c-str">"docs"</span>{"}"})</code><span className="caret">▋</span></pre>
          </motion.div>
        </div>

        <motion.div className="metrics" {...fadeUp(0.1)}>{metrics.map((metric) => <div className="metric" key={metric.label}><strong><Counter value={metric.value} suffix={metric.suffix} prefix={metric.prefix ?? ""} decimals={metric.decimals} /></strong><small>{metric.label}</small></div>)}</motion.div>
      </section>

      <section id="pricing" className="pricing section-wrap">
        <div className="section-heading"><motion.div {...fadeUp()}><div className="section-label"><span>02</span> / PRICING</div><h2>Scale at the speed<br />of <em>thought.</em></h2></motion.div><motion.p {...fadeUp(0.12)}>Start free, upgrade when you ship. No surprise bills — ever.</motion.p></div>
        <motion.div className="pricing-grid" variants={staggerGrid} initial="hidden" whileInView="show" viewport={viewport}>
          {plans.map((plan) => (
            <motion.article className={plan.featured ? "price-card popular" : "price-card"} key={plan.name} variants={staggerItem}>
              {plan.featured && <span className="popular-badge">MOST POPULAR</span>}
              <h3>{plan.name}</h3>
              <p className="price-blurb">{plan.blurb}</p>
              <div className="price-row"><strong>{plan.price}</strong><span>{plan.cadence}</span></div>
              <ul className="price-features">{plan.features.map((feature) => <li key={feature}><Check /> {feature}</li>)}</ul>
              <a className={plan.featured ? "button button-lime price-cta" : "button button-ghost price-cta"} href="#contact">{plan.cta} <Arrow /></a>
            </motion.article>
          ))}
        </motion.div>
        <motion.p className="pricing-note" {...fadeUp(0.15)}>Every plan includes TLS in transit, AES-256 at rest, and full data export. Save 20% with annual billing · Need 10B+ vectors or BYOC? <a className="text-link inline-link" href="#contact">Talk to us <Arrow diagonal /></a></motion.p>
      </section>

      <section id="about" className="intro section-wrap">
        <motion.div className="section-label" {...fadeUp()}><span>03</span> / ABOUT US</motion.div>
        <div className="intro-copy"><motion.h2 {...fadeUp(0.05)}>Built by engineers,<br />for <em>engineers.</em></motion.h2><motion.div className="intro-detail" {...fadeUp(0.15)}><p>HyprVector started with one observation: AI apps hallucinate when their context goes stale. We’re building the retrieval layer we always wanted — fast, open, and developer-first. It’s early days, and we’d rather under-promise and over-deliver than invent numbers.</p><a className="text-link" href="#contact">Join the journey <Arrow diagonal /></a></motion.div></div>
        <motion.div className="stats" {...fadeUp(0.2)}><div><strong><Counter value={100} suffix="%" /></strong><small>open-source SDKs — Python, TypeScript, Go & Rust</small></div><div><strong><Counter value={8} suffix="ms" /></strong><small>p99 vector query latency target — measured, not imagined</small></div><div><strong><Counter value={0} prefix="$" /></strong><small>to start — free tier, no credit card required</small></div><div className="stat-note">Day one.<br /><em>Built to last.</em></div></motion.div>
        <motion.div className="intro-photo" initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} viewport={viewport} transition={{ duration: 1, delay: 0.15, ease: EASE }}><img src="/images/about.jpg" alt="The HyprVector team mapping out retrieval architecture together" /><div className="photo-stamp">Built with<br />intention <span>✳</span></div></motion.div>
      </section>

      <section className="manifesto">
        <motion.div className="manifesto-image" initial={{ opacity: 0, x: -70 }} whileInView={{ opacity: 1, x: 0 }} viewport={viewport} transition={{ duration: 0.9, ease: EASE }}><img src="/images/ourwork.jpg" alt="HyprVector office overlooking the city at sunset" /></motion.div>
        <div className="manifesto-copy"><motion.div className="section-label" {...fadeUp(0.05)}><span>04</span> / WHY WE EXIST</motion.div><motion.h2 {...fadeUp(0.12)}>AI deserves<br />better <em>memory.</em></motion.h2><motion.p {...fadeUp(0.2)}>Models hallucinate when context goes stale. HyprVector gives every model fresh, permissioned, retrieval-grounded knowledge — so answers stay accurate while your data keeps changing.</motion.p><motion.div {...fadeUp(0.28)}><a className="button button-lime" href="#contact">Read our manifesto <Arrow /></a></motion.div><div className="manifesto-scribble">Memory is<br />a feature. <span>↗</span></div></div>
      </section>

      <section className="cta" id="contact">
        <div className="cta-orbit orbit-one"/><div className="cta-orbit orbit-two"/>
        <motion.div className="section-label" {...fadeUp()}><span>05</span> / YOUR MOVE</motion.div>
        <motion.h2 {...fadeUp(0.08)}>Launch your first<br />index in <em>minutes.</em></motion.h2>
        <motion.div {...fadeUp(0.18)}><a className="button button-lime pulse-glow" href="mailto:hello@hyprvector.com">Get started free <Arrow diagonal /></a></motion.div>
        <motion.p {...fadeUp(0.26)}>Tell us what you’re building. We’ll have you querying billions of vectors before lunch.</motion.p>
        <div className="cta-doodle">✳</div>
      </section>

      <footer className="footer"><div className="footer-main"><div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark"><Image className="brand-logo" src="/images/hyprvector-mark.png" alt="" width={36} height={36} /></span><BrandWordmark /></a><p>Vector search in<br />a different dimension.</p></div><div className="footer-col"><span className="footer-title">EXPLORE</span><a href="#product">Product</a><a href="#pricing">Pricing</a><a href="#about">About</a></div><div className="footer-col"><span className="footer-title">SAY HELLO</span><a href="mailto:hello@hyprvector.com">hello@hyprvector.com</a><a href="#contact">Docs ↗</a><a href="#contact">GitHub ↗</a></div><div className="footer-note">Have a good build.<br /><span>Make it a great one.</span> <b>✳</b></div></div><div className="footer-bottom"><span>© 2026 HyprVector Inc.</span><span>Made with intention <b>♥</b></span><a href="#top">Back to top ↑</a></div></footer>
    </main>
    </MotionConfig>
  );
}
