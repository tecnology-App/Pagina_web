// Variation A — Minimalist corporate site
// Multi-page SPA: Home / Services / About / Contact
// Light-first with light/dark toggle, ES/EN toggle

const { useState, useEffect, useMemo, useRef } = React;

// ============================================================
// THEME
// ============================================================
const themeA = {
  light: {
    bg: '#FBFBFD',
    bgAlt: '#F2F4F8',
    surface: '#FFFFFF',
    border: 'rgba(14,27,92,0.10)',
    borderStrong: 'rgba(14,27,92,0.18)',
    text: '#0B1438',
    textMuted: '#4B5576',
    textDim: '#8089A3',
    navy: '#0E1B5C',
    sky: '#1EA4E9',
    skyTint: '#E6F5FD',
    accent: '#0E1B5C',
  },
  dark: {
    bg: '#070B1E',
    bgAlt: '#0D1330',
    surface: '#10173A',
    border: 'rgba(255,255,255,0.08)',
    borderStrong: 'rgba(255,255,255,0.16)',
    text: '#F5F7FC',
    textMuted: '#B4BCD4',
    textDim: '#6B7395',
    navy: '#2D3FA0',
    sky: '#38B8F7',
    skyTint: 'rgba(56,184,247,0.12)',
    accent: '#38B8F7',
  },
};

// ============================================================
// LAYOUT PRIMITIVES
// ============================================================
function Container({ children, style }) {
  return (
    <div style={{ width: '100%', maxWidth: 1240, margin: '0 auto', padding: '0 32px', ...style }}>
      {children}
    </div>
  );
}

function Section({ children, style, alt, t }) {
  return (
    <section style={{ background: alt ? t.bgAlt : 'transparent', padding: '120px 0', ...style }}>
      <Container>{children}</Container>
    </section>
  );
}

function Eyebrow({ children, t }) {
  return (
    <div
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 12,
        letterSpacing: '0.18em',
        color: t.sky,
        textTransform: 'uppercase',
        fontWeight: 500,
        marginBottom: 20,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <span style={{ width: 24, height: 1, background: t.sky }} />
      {children}
    </div>
  );
}

function Btn({ children, onClick, primary, t, style }) {
  const [hover, setHover] = useState(false);
  const base = primary
    ? { background: t.navy, color: '#fff', border: `1px solid ${t.navy}` }
    : { background: 'transparent', color: t.text, border: `1px solid ${t.borderStrong}` };
  const hov = primary
    ? { background: t.sky, borderColor: t.sky }
    : { background: t.text, color: t.bg, borderColor: t.text };
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        ...base,
        ...(hover ? hov : {}),
        padding: '14px 26px',
        borderRadius: 999,
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 500,
        fontSize: 15,
        letterSpacing: '-0.01em',
        cursor: 'pointer',
        transition: 'all 0.25s ease',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

// ============================================================
// NAV
// ============================================================
function Nav({ page, setPage, lang, setLang, dark, setDark, t, c }) {
  const items = [
    ['home', c.nav.home],
    ['services', c.nav.services],
    ['about', c.nav.about],
    ['contact', c.nav.contact],
  ];
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: dark ? 'rgba(7,11,30,0.85)' : 'rgba(251,251,253,0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: `1px solid ${t.border}`,
      }}
    >
      <Container>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 76 }}>
          <button
            onClick={() => setPage('home')}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
          >
            <Wordmark size={34} navy={t.text} sky={t.sky} onDark={dark} />
          </button>
          <nav style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
            {items.map(([k, label]) => (
              <button
                key={k}
                onClick={() => setPage(k)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 15,
                  fontWeight: 500,
                  color: page === k ? t.text : t.textMuted,
                  position: 'relative',
                  paddingBottom: 6,
                }}
              >
                {label}
                {page === k && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: 2,
                      background: t.sky,
                      borderRadius: 2,
                    }}
                  />
                )}
              </button>
            ))}
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              style={{
                background: 'none',
                border: `1px solid ${t.border}`,
                borderRadius: 999,
                padding: '6px 12px',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                letterSpacing: '0.1em',
                color: t.textMuted,
                cursor: 'pointer',
                display: 'flex',
                gap: 6,
              }}
            >
              <span style={{ color: lang === 'es' ? t.text : t.textDim, fontWeight: 600 }}>ES</span>
              <span>/</span>
              <span style={{ color: lang === 'en' ? t.text : t.textDim, fontWeight: 600 }}>EN</span>
            </button>
            <button
              onClick={() => setDark(!dark)}
              style={{
                background: 'none',
                border: `1px solid ${t.border}`,
                borderRadius: 999,
                width: 36,
                height: 36,
                cursor: 'pointer',
                color: t.text,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label="Toggle theme"
            >
              {dark ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
            <Btn primary t={t} onClick={() => setPage('contact')}>
              {c.cta.quote}
            </Btn>
          </div>
        </div>
      </Container>
    </header>
  );
}

Object.assign(window, { themeA, Container, Section, Eyebrow, Btn, Nav });
