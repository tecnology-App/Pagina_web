// Variation A pages

// ============================================================
// HOME
// ============================================================
function HomeA({ setPage, t, c, lang }) {
  return (
    <>
      {/* HERO */}
      <section style={{ padding: '100px 0 80px', position: 'relative', overflow: 'hidden' }}>
        {/* Subtle grid bg */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(${t.border} 1px, transparent 1px), linear-gradient(90deg, ${t.border} 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
            maskImage: 'radial-gradient(ellipse at 50% 40%, black 20%, transparent 75%)',
            opacity: 0.5,
          }}
        />
        <Container style={{ position: 'relative' }}>
          <div className="tapA-hero-grid">
            <div>
              <Eyebrow t={t}>{c.hero.eyebrow}</Eyebrow>
              <h1
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: 'clamp(40px, 7vw, 72px)',
                  lineHeight: 1.02,
                  letterSpacing: '-0.035em',
                  color: t.text,
                  margin: '0 0 28px',
                  textWrap: 'balance',
                }}
              >
                {c.hero.title.split('.')[0]}.
                <br />
                <span style={{ color: t.sky, fontStyle: 'italic', fontWeight: 500 }}>
                  {c.hero.title.split('.').slice(1).join('.').trim() || ''}
                </span>
              </h1>
              <p
                style={{
                  fontSize: 19,
                  lineHeight: 1.55,
                  color: t.textMuted,
                  maxWidth: 540,
                  margin: '0 0 40px',
                  textWrap: 'pretty',
                }}
              >
                {c.hero.sub}
              </p>
              <div style={{ display: 'flex', gap: 12, marginBottom: 56 }}>
                <Btn primary t={t} onClick={() => setPage('contact')}>
                  {c.cta.start} →
                </Btn>
                <Btn t={t} onClick={() => setPage('services')}>
                  {c.cta.learnMore}
                </Btn>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48, paddingTop: 32, borderTop: `1px solid ${t.border}` }}>
                {[c.hero.stat1, c.hero.stat2, c.hero.stat3].map((s, i) => (
                  <div key={i}>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 34, fontWeight: 600, color: t.text, letterSpacing: '-0.02em', lineHeight: 1 }}>
                      {s.n}
                    </div>
                    <div style={{ fontSize: 13, color: t.textMuted, marginTop: 6 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <HeroVisual t={t} />
            </div>
          </div>
        </Container>
      </section>

      {/* TRUST BAR */}
      <div style={{ borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}`, padding: '28px 0', background: t.bgAlt }}>
        <Container>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: '0.12em', color: t.textMuted, textTransform: 'uppercase' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={t.sky} strokeWidth="2.5">
              <path d="M12 2l3 7 7 .75-5.25 5 1.5 7.25L12 18l-6.25 4 1.5-7.25L2 9.75 9 9z" />
            </svg>
            {c.trust}
          </div>
        </Container>
      </div>

      {/* SERVICES PREVIEW */}
      <Section t={t}>
        <div className="tapA-split" style={{ marginBottom: 64 }}>
          <div>
            <Eyebrow t={t}>02 · {c.nav.services}</Eyebrow>
            <h2 style={headlineStyle(t)}>{c.services.title}</h2>
          </div>
          <p style={{ ...subStyle(t), alignSelf: 'end', paddingBottom: 8 }}>{c.services.sub}</p>
        </div>
        <div className="tapA-services-grid-3" style={{ background: t.border, border: `1px solid ${t.border}`, borderRadius: 20, overflow: 'hidden' }}>
          {c.services.items.slice(0, 6).map((s, i) => (
            <ServiceCard key={i} s={s} t={t} />
          ))}
        </div>
        <div style={{ marginTop: 48, textAlign: 'center' }}>
          <Btn t={t} onClick={() => setPage('services')}>
            {c.cta.learnMore} →
          </Btn>
        </div>
      </Section>

      {/* EMPRENDE CATÁLOGO — featured product */}
      <EmprendeSection t={t} c={c} lang={lang} />

      {/* PROCESS */}
      <Section t={t} alt>
        <div style={{ marginBottom: 64 }}>
          <Eyebrow t={t}>03 · {c.process.title}</Eyebrow>
          <div className="tapA-split" style={{ gridTemplateColumns: '2fr 1fr' }}>
            <h2 style={headlineStyle(t)}>{c.process.title}</h2>
            <p style={{ ...subStyle(t), alignSelf: 'end', paddingBottom: 8 }}>{c.process.sub}</p>
          </div>
        </div>
        <div className="tapA-process-grid">
          {c.process.steps.map((s, i) => (
            <div key={i} style={{ padding: '32px 0', borderTop: `1px solid ${t.borderStrong}` }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: t.sky, marginBottom: 20 }}>
                /{s.n}
              </div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 500, color: t.text, margin: '0 0 12px', letterSpacing: '-0.02em' }}>
                {s.t}
              </h3>
              <p style={{ fontSize: 15, lineHeight: 1.55, color: t.textMuted, margin: 0 }}>{s.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section t={t} style={{ padding: '100px 0 140px' }}>
        <div
          style={{
            background: t.navy,
            borderRadius: 28,
            padding: '80px 72px',
            position: 'relative',
            overflow: 'hidden',
            color: '#fff',
          }}
        >
          <div
            aria-hidden
            style={{
              position: 'absolute',
              right: -80,
              top: -80,
              width: 400,
              height: 400,
              background: `radial-gradient(circle, ${t.sky}55, transparent 70%)`,
              filter: 'blur(10px)',
            }}
          />
          <div style={{ position: 'relative', maxWidth: 720 }}>
            <Eyebrow t={{ ...t, sky: '#8DD5F8' }}>{c.cta.start.toUpperCase()}</Eyebrow>
            <h2 style={{ ...headlineStyle(t), color: '#fff', margin: '0 0 24px' }}>
              {c.contact.title}
            </h2>
            <p style={{ fontSize: 19, lineHeight: 1.5, color: 'rgba(255,255,255,0.75)', margin: '0 0 36px', maxWidth: 560 }}>
              {c.contact.sub}
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <Btn primary t={{ ...t, navy: '#fff' }} style={{ background: '#fff', color: t.navy, border: '1px solid #fff' }} onClick={() => setPage('contact')}>
                {c.cta.contact} →
              </Btn>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

// ============================================================
// HERO VISUAL — big animated logo in a subtle frame
// ============================================================
function HeroVisual({ t }) {
  return (
    <div
      style={{
        width: 440,
        height: 440,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Outer dashed ring */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: `1px dashed ${t.borderStrong}`,
          animation: 'tap-spin 60s linear infinite',
        }}
      />
      {/* Inner ring */}
      <div
        style={{
          position: 'absolute',
          inset: 50,
          borderRadius: '50%',
          border: `1px solid ${t.border}`,
        }}
      />
      {/* Corner ticks */}
      {[0, 90, 180, 270].map((a) => (
        <div
          key={a}
          style={{
            position: 'absolute',
            width: 10,
            height: 10,
            background: t.sky,
            borderRadius: '50%',
            transform: `rotate(${a}deg) translate(220px) rotate(-${a}deg)`,
          }}
        />
      ))}
      <AnimatedLogo size={340} navy={t.navy} sky={t.sky} />
      <style>{`@keyframes tap-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// ============================================================
// SERVICE CARD
// ============================================================
function ServiceCard({ s, t, big }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? t.bgAlt : t.surface,
        padding: big ? '48px' : '40px 36px',
        transition: 'background 0.25s ease',
        cursor: 'default',
        position: 'relative',
      }}
    >
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: t.sky, marginBottom: 24, letterSpacing: '0.1em' }}>
        /{s.k}
      </div>
      <h3
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: big ? 28 : 22,
          fontWeight: 500,
          color: t.text,
          margin: '0 0 14px',
          letterSpacing: '-0.02em',
          lineHeight: 1.2,
        }}
      >
        {s.t}
      </h3>
      <p style={{ fontSize: 14.5, lineHeight: 1.6, color: t.textMuted, margin: '0 0 24px', textWrap: 'pretty' }}>
        {s.d}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {s.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              padding: '4px 10px',
              border: `1px solid ${t.border}`,
              borderRadius: 999,
              color: t.textMuted,
              letterSpacing: '0.04em',
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

// shared text styles
function headlineStyle(t) {
  return {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 56,
    fontWeight: 500,
    color: t.text,
    margin: 0,
    letterSpacing: '-0.03em',
    lineHeight: 1.05,
    textWrap: 'balance',
  };
}
function subStyle(t) {
  return { fontSize: 18, lineHeight: 1.55, color: t.textMuted, margin: 0, textWrap: 'pretty' };
}

Object.assign(window, { HomeA, HeroVisual, ServiceCard, headlineStyle, subStyle });
