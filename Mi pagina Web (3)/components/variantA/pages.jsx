// Variation A — remaining pages (Services, About, Contact) + Footer

function ServicesA({ setPage, t, c }) {
  return (
    <>
      <section style={{ padding: '100px 0 60px' }}>
        <Container>
          <Eyebrow t={t}>{c.nav.services}</Eyebrow>
          <h1 style={{ ...headlineStyle(t), fontSize: 'clamp(40px, 8vw, 72px)', maxWidth: 900 }}>{c.services.title}</h1>
          <p style={{ ...subStyle(t), maxWidth: 640, marginTop: 24, fontSize: 20 }}>{c.services.sub}</p>
        </Container>
      </section>

      <Section t={t} style={{ padding: '40px 0 100px' }}>
        <div className="tapA-services-grid-2" style={{ background: t.border, border: `1px solid ${t.border}`, borderRadius: 20, overflow: 'hidden' }}>
          {c.services.items.map((s, i) => (
            <ServiceCard key={i} s={s} t={t} big />
          ))}
        </div>
      </Section>

      <CTASection setPage={setPage} t={t} c={c} />
    </>
  );
}

function AboutA({ setPage, t, c }) {
  return (
    <>
      <section style={{ padding: '100px 0 60px' }}>
        <Container>
          <div className="tapA-split-even" style={{ alignItems: 'start' }}>
            <div>
              <Eyebrow t={t}>{c.nav.about}</Eyebrow>
              <h1 style={{ ...headlineStyle(t), fontSize: 'clamp(36px, 7vw, 64px)' }}>{c.about.title}</h1>
            </div>
            <div style={{ paddingTop: 80 }}>
              <p style={{ ...subStyle(t), fontSize: 22, color: t.text, margin: '0 0 24px', fontWeight: 400 }}>{c.about.lead}</p>
              <p style={subStyle(t)}>{c.about.body}</p>
            </div>
          </div>
        </Container>
      </section>

      <Section t={t} alt>
        <div className="tapA-process-grid">
          {c.about.values.map((v, i) => (
            <div key={i} style={{ background: t.surface, padding: 40, borderRadius: 20, border: `1px solid ${t.border}` }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: t.skyTint, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: t.sky }} />
              </div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, fontWeight: 500, color: t.text, margin: '0 0 10px', letterSpacing: '-0.02em' }}>{v.t}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: t.textMuted, margin: 0 }}>{v.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTASection setPage={setPage} t={t} c={c} />
    </>
  );
}

function ContactA({ t, c }) {
  const [sent, setSent] = useState(false);
  return (
    <section style={{ padding: '100px 0 140px' }}>
      <Container>
        <div className="tapA-split-even" style={{ gridTemplateColumns: '1fr 1.1fr' }}>
          <div>
            <Eyebrow t={t}>{c.nav.contact}</Eyebrow>
            <h1 style={{ ...headlineStyle(t), fontSize: 'clamp(36px, 6vw, 56px)', marginBottom: 24 }}>{c.contact.title}</h1>
            <p style={{ ...subStyle(t), marginBottom: 48 }}>{c.contact.sub}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {[
                { icon: 'mail', k: 'Email', v: c.contact.email, href: `mailto:${c.contact.email}` },
                { icon: 'phone', k: c.contact.fields.phone, v: c.contact.phone, href: `tel:${c.contact.phone.replace(/\s/g,'')}` },
                { icon: 'map', k: 'Location', v: c.contact.location },
              ].map((row, i) => (
                <a key={i} href={row.href} style={{ display: 'flex', gap: 20, alignItems: 'center', padding: '20px 0', borderTop: `1px solid ${t.border}`, textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: t.skyTint, display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.sky }}>
                    <ContactIcon type={row.icon} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.1em', color: t.textDim, textTransform: 'uppercase' }}>{row.k}</div>
                    <div style={{ fontSize: 16, color: t.text, marginTop: 4, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500 }}>{row.v}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 24, padding: 40 }}
          >
            {sent ? (
              <div style={{ textAlign: 'center', padding: '80px 20px' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: t.skyTint, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={t.sky} strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
                </div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, color: t.text, margin: '0 0 8px' }}>¡Gracias!</h3>
                <p style={{ color: t.textMuted, margin: 0 }}>Recibimos tu mensaje. Te contactaremos pronto.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 20 }}>
                <Field t={t} label={c.contact.fields.name} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <Field t={t} label={c.contact.fields.email} type="email" />
                  <Field t={t} label={c.contact.fields.phone} />
                </div>
                <Field t={t} label={c.contact.fields.company} />
                <Field t={t} label={c.contact.fields.message} textarea />
                <Btn primary t={t} style={{ width: '100%', justifyContent: 'center', padding: '18px' }}>
                  {c.contact.fields.send} →
                </Btn>
              </div>
            )}
          </form>
        </div>
      </Container>
    </section>
  );
}

function Field({ t, label, type = 'text', textarea }) {
  const [focus, setFocus] = useState(false);
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <label style={{ display: 'block' }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.1em', color: t.textMuted, textTransform: 'uppercase', marginBottom: 8 }}>
        {label}
      </div>
      <Tag
        type={type}
        rows={textarea ? 5 : undefined}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
          borderBottom: `1px solid ${focus ? t.sky : t.borderStrong}`,
          padding: '10px 0',
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: 16,
          color: t.text,
          outline: 'none',
          transition: 'border 0.2s',
          resize: textarea ? 'vertical' : 'none',
        }}
      />
    </label>
  );
}

function ContactIcon({ type }) {
  const p = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (type === 'mail') return <svg {...p}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>;
  if (type === 'phone') return <svg {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
  return <svg {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>;
}

function CTASection({ setPage, t, c }) {
  return (
    <Section t={t} style={{ padding: '80px 0 140px' }}>
      <div style={{ background: t.navy, borderRadius: 28, padding: '72px', textAlign: 'center', color: '#fff', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden style={{ position: 'absolute', left: '50%', top: '-40%', transform: 'translateX(-50%)', width: 600, height: 600, background: `radial-gradient(circle, ${t.sky}44, transparent 65%)` }} />
        <div style={{ position: 'relative' }}>
          <h2 style={{ ...headlineStyle(t), color: '#fff', fontSize: 48, margin: '0 auto 20px', maxWidth: 720 }}>{c.contact.title}</h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 18, margin: '0 auto 32px', maxWidth: 560 }}>{c.contact.sub}</p>
          <button onClick={() => setPage('contact')} style={{ background: '#fff', color: t.navy, border: 'none', padding: '16px 32px', borderRadius: 999, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500, fontSize: 15, cursor: 'pointer' }}>
            {c.cta.contact} →
          </button>
        </div>
      </div>
    </Section>
  );
}

function FooterA({ t, c, setPage, lang }) {
  return (
    <footer style={{ borderTop: `1px solid ${t.border}`, padding: '60px 0 40px', background: t.bgAlt }}>
      <Container>
        <div className="tapA-footer-grid" style={{ marginBottom: 48 }}>
          <div>
            <Wordmark size={36} navy={t.text} sky={t.sky} onDark={t.bg === '#070B1E'} />
            <p style={{ color: t.textMuted, fontSize: 14, lineHeight: 1.6, margin: '20px 0 0', maxWidth: 320 }}>{c.footer.tagline}</p>
          </div>
          {[
            { title: c.nav.services, links: c.services.items.slice(0, 4).map((s) => s.t) },
            { title: c.nav.about, links: [c.nav.about, c.process.title] },
            { title: c.nav.contact, links: [c.contact.email, c.contact.phone] },
          ].map((col, i) => (
            <div key={i}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: t.textDim, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>{col.title}</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map((l, j) => (
                  <li key={j} style={{ fontSize: 14, color: t.textMuted }}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: `1px solid ${t.border}`, paddingTop: 24, display: 'flex', justifyContent: 'space-between', fontSize: 12, color: t.textDim, fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.05em' }}>
          <span>© 2026 TECNOLOGYAPP · {c.footer.rights.toUpperCase()}</span>
          <span>MADE IN COSTA RICA 🇨🇷</span>
        </div>
      </Container>
    </footer>
  );
}

Object.assign(window, { ServicesA, AboutA, ContactA, FooterA, CTASection, Field });
