'use client';

import LangProvider, { useLang } from './LangProvider';
import { Reveal, MouseGlow, ParallaxBlob } from './effects';

function Nav() {
  const { t, toggle, lang } = useLang();
  return (
    <header className="nav">
      <a className="nav-brand" href="#top">
        IS<span className="accent">.</span>
      </a>
      <nav className="nav-links">
        <a href="#work">{t.nav.work}</a>
        <a href="#about">{t.nav.about}</a>
        <a href="https://github.com/ibrahimDataEng" target="_blank" rel="noreferrer">
          {t.nav.github}
        </a>
        <button className="lang-toggle" onClick={toggle} aria-label="Toggle language">
          {t.toggle}
        </button>
      </nav>
    </header>
  );
}

function Hero() {
  const { t } = useLang();
  return (
    <section className="hero" id="top">
      <ParallaxBlob className="blob-1" speed={0.12} />
      <ParallaxBlob className="blob-2" speed={0.22} />
      <div className="hero-inner">
        <Reveal delay={100}>
          <p className="hero-greeting">
            <span className="rule" />
            {t.hero.greeting}
          </p>
        </Reveal>
        <Reveal delay={250}>
          <h1 className="hero-name">{t.hero.name}</h1>
        </Reveal>
        <Reveal delay={420}>
          <p className="hero-tagline">{t.hero.tagline}</p>
        </Reveal>
        <Reveal delay={580}>
          <a className="hero-cta" href="#work">
            {t.hero.cta}
            <span className="cta-arrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </Reveal>
      </div>
      <div className="scroll-hint" aria-hidden="true">
        <span>{t.hero.scroll}</span>
        <span className="scroll-line" />
      </div>
    </section>
  );
}

function ProtonCard({ card, i, viewLabel, privateLabel }) {
  const inner = (
    <>
      <div className="card-top">
        <span className="card-index">{String(i + 1).padStart(2, '0')}</span>
        <h3 className="card-name">{card.name}</h3>
      </div>
      <p className="card-repo">{card.repo}</p>
      <p className="card-desc">{card.desc}</p>
      <div className="card-tags">
        {card.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      <span className="card-link">
        {card.url ? viewLabel : privateLabel}
        {card.url && (
          <span className="card-link-arrow" aria-hidden="true">
            ↗
          </span>
        )}
      </span>
    </>
  );
  const cls = `proton-card ${card.url ? 'is-linked' : ''}`;
  return (
    <Reveal delay={i * 90}>
      {card.url ? (
        <a className={cls} href={card.url} target="_blank" rel="noreferrer">
          {inner}
        </a>
      ) : (
        <div className={cls}>{inner}</div>
      )}
    </Reveal>
  );
}

function Proton() {
  const { t } = useLang();
  return (
    <section className="section" id="work">
      <Reveal>
        <p className="section-label">
          <span className="rule" />
          {t.proton.label}
        </p>
      </Reveal>
      <Reveal delay={120}>
        <h2 className="proton-title">
          {t.proton.title}
          <span className="accent">.</span>
        </h2>
      </Reveal>
      <Reveal delay={220}>
        <p className="proton-subtitle">{t.proton.subtitle}</p>
      </Reveal>
      <div className="proton-grid">
        {t.proton.cards.map((card, i) => (
          <ProtonCard
            key={card.repo}
            card={card}
            i={i}
            viewLabel={t.proton.viewRepo}
            privateLabel={t.proton.privateRepo}
          />
        ))}
      </div>
    </section>
  );
}

function About() {
  const { t } = useLang();
  return (
    <section className="section about" id="about">
      <Reveal>
        <p className="section-label">
          <span className="rule" />
          {t.about.label}
        </p>
      </Reveal>
      <Reveal delay={120}>
        <h2 className="about-name">{t.about.title}</h2>
      </Reveal>
      <Reveal delay={220}>
        <p className="about-role">{t.about.role}</p>
      </Reveal>
      <Reveal delay={320}>
        <p className="about-desc">{t.about.desc}</p>
      </Reveal>
    </section>
  );
}

function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <a
        href="https://github.com/ibrahimDataEng"
        target="_blank"
        rel="noreferrer"
        className="footer-gh"
        aria-label="GitHub"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      </a>
      <p>{t.footer.built}</p>
    </footer>
  );
}

function Site() {
  return (
    <>
      <MouseGlow />
      <Nav />
      <main>
        <Hero />
        <Proton />
        <About />
      </main>
      <Footer />
    </>
  );
}

export default function Page() {
  return (
    <LangProvider>
      <Site />
    </LangProvider>
  );
}
