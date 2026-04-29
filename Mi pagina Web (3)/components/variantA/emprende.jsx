// Emprende Catálogo featured section — slots into Variant A home

const EMPRENDE_PURPLE = '#6D5DF6';
const EMPRENDE_GREEN = '#16A34A';
const EMPRENDE_URL = 'https://emprende-catalogo.tecnology-app.com';

const EMPRENDE_FEATURES_ES = [
  { ic: 'catalog', t: 'Catálogo digital', d: 'Fotos, precios y descripciones de tus productos.' },
  { ic: 'tags', t: 'Doble catálogo', d: 'Precios al detalle y al mayoreo para distribuidores.' },
  { ic: 'cart', t: 'Carrito de pedidos', d: 'Tus clientes seleccionan y envían el pedido directo.' },
  { ic: 'gps', t: 'Delivery con GPS', d: 'El cliente marca su ubicación en el mapa para entrega.' },
  { ic: 'whatsapp', t: 'Botón de WhatsApp', d: 'Contacto directo desde cada producto.' },
  { ic: 'bell', t: 'Notificaciones push', d: 'Te avisamos al instante de cada nuevo pedido.' },
  { ic: 'palette', t: 'Colores personalizables', d: 'El catálogo con la identidad de tu marca.' },
  { ic: 'globe', t: 'Multi-moneda', d: 'CRC, USD y +10 monedas disponibles.' },
];

const EMPRENDE_FEATURES_EN = [
  { ic: 'catalog', t: 'Digital catalog', d: 'Photos, prices and descriptions for every product.' },
  { ic: 'tags', t: 'Dual pricing', d: 'Retail and wholesale prices for distributors.' },
  { ic: 'cart', t: 'Order cart', d: 'Customers pick products and send the order directly.' },
  { ic: 'gps', t: 'GPS delivery', d: 'Customers pin their location on the map for delivery.' },
  { ic: 'whatsapp', t: 'WhatsApp button', d: 'Direct contact from every product card.' },
  { ic: 'bell', t: 'Push notifications', d: 'Instant alerts on every new order.' },
  { ic: 'palette', t: 'Custom colors', d: 'Catalog matches your brand identity.' },
  { ic: 'globe', t: 'Multi-currency', d: 'CRC, USD and 10+ currencies supported.' },
];

const EMPRENDE_PLANS = [
  { name: 'Gratis', price: '$0', tag: 'Sin tarjeta' },
  { name: 'Starter', price: '$9.99' },
  { name: 'Negocio', price: '$24.99', featured: true, tag: 'Más popular' },
  { name: 'Pro', price: '$49.99' },
  { name: 'Enterprise', price: '$99.99' },
];

function EmprendeIcon({ k, color = EMPRENDE_PURPLE, size = 22 }) {
  const s = { width: size, height: size, stroke: color, strokeWidth: 1.8, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (k) {
    case 'catalog': return <svg viewBox="0 0 24 24" style={s}><path d="M5 4h14v16H5z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>;
    case 'tags': return <svg viewBox="0 0 24 24" style={s}><path d="M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9-9-9z"/><circle cx="8" cy="8" r="1.2" fill={color} stroke="none"/></svg>;
    case 'cart': return <svg viewBox="0 0 24 24" style={s}><path d="M3 5h2l2 12h11l2-9H6"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>;
    case 'gps': return <svg viewBox="0 0 24 24" style={s}><path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>;
    case 'whatsapp': return <svg viewBox="0 0 24 24" style={s}><path d="M21 12a9 9 0 1 1-3.5-7.1L21 4l-1 3.5A9 9 0 0 1 21 12z"/><path d="M8.5 9.5c.3 2.5 3.5 5.7 6 6 .9.1 1.7-.7 1.7-1.5l-1.7-1-1.5 1c-1-.5-2-1.5-2.5-2.5l1-1.5-1-1.7c-.8 0-1.6.8-1.5 1.7z"/></svg>;
    case 'bell': return <svg viewBox="0 0 24 24" style={s}><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2H4.5z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>;
    case 'palette': return <svg viewBox="0 0 24 24" style={s}><path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.5 1.5-1.5 0-.7-.4-1-.4-1.5 0-1 .8-1.5 1.7-1.5H17a4 4 0 0 0 4-4 8 8 0 0 0-9-9.5z"/><circle cx="7.5" cy="11.5" r="1" fill={color} stroke="none"/><circle cx="11" cy="7.5" r="1" fill={color} stroke="none"/><circle cx="16" cy="9" r="1" fill={color} stroke="none"/></svg>;
    case 'globe': return <svg viewBox="0 0 24 24" style={s}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>;
    default: return null;
  }
}

function EmprendeSection({ t, c, lang }) {
  const isDark = t.bg === '#070B1E';
  const features = lang === 'en' ? EMPRENDE_FEATURES_EN : EMPRENDE_FEATURES_ES;
  const surface = isDark ? '#0E1438' : '#FFFFFF';
  const altSurface = isDark ? '#0A0F2E' : '#F4F1FF';
  return (
    <Section t={t} alt>
      <Container>
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 16, alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: t.textMuted }}>
            04 · {lang === 'en' ? 'Featured product' : 'Producto destacado'}
          </span>
          <span style={{ height: 1, background: t.border }} />
        </div>

        <div className="tapA-emprende-hero" style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 80, alignItems: 'center', marginBottom: 80 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '8px 14px', borderRadius: 999, background: altSurface, border: `1px solid ${isDark ? 'rgba(109,93,246,0.3)' : 'rgba(109,93,246,0.18)'}`, marginBottom: 24 }}>
              <span style={{ width: 24, height: 24, borderRadius: 6, background: EMPRENDE_PURPLE, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7l1-3h16l1 3M3 7v13h18V7M3 7h18M9 11a3 3 0 0 0 6 0"/></svg>
              </span>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 14, color: t.text, letterSpacing: '-0.01em' }}>Emprende Catálogo</span>
              <span style={{ fontSize: 11, padding: '3px 8px', borderRadius: 999, background: EMPRENDE_PURPLE, color: '#fff', fontWeight: 600, letterSpacing: '0.04em' }}>SaaS</span>
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(36px, 5.5vw, 64px)', fontWeight: 600, lineHeight: 1.04, letterSpacing: '-0.035em', color: t.text, margin: '0 0 24px', textWrap: 'balance' }}>
              {lang === 'en' ? (<>Your store online, <span style={{ color: EMPRENDE_PURPLE, fontStyle: 'italic', fontWeight: 500 }}>without the hassle.</span></>) : (<>Tu tienda en línea, <span style={{ color: EMPRENDE_PURPLE, fontStyle: 'italic', fontWeight: 500 }}>sin complicaciones.</span></>)}
            </h2>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: t.textMuted, maxWidth: 540, marginTop: 0, marginBottom: 32, textWrap: 'pretty' }}>
              {lang === 'en'
                ? 'Build a professional digital catalog in minutes. Show products, take orders and serve customers via WhatsApp — no physical store, no technical skills.'
                : 'Crea tu catálogo digital profesional en minutos. Muestra productos, recibe pedidos y atiende a tus clientes por WhatsApp — sin tienda física ni conocimientos técnicos.'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a href={EMPRENDE_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 24px', borderRadius: 12, background: EMPRENDE_GREEN, color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: 15, fontFamily: "'Space Grotesk', sans-serif", boxShadow: '0 8px 24px -8px rgba(22,163,74,0.45)' }}>
                {lang === 'en' ? 'Create my catalog' : 'Crear mi catálogo'} →
              </a>
              <a href={`${EMPRENDE_URL}#planes`} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 24px', borderRadius: 12, background: 'transparent', color: t.text, textDecoration: 'none', fontWeight: 600, fontSize: 15, fontFamily: "'Space Grotesk', sans-serif", border: `1.5px solid ${t.borderStrong}` }}>
                {lang === 'en' ? 'See plans' : 'Ver planes'}
              </a>
            </div>
          </div>

          {/* Mock device cluster */}
          <div style={{ position: 'relative', minHeight: 440 }}>
            {/* Desktop browser mock */}
            <div style={{ position: 'absolute', inset: '20px 40px 80px 0', background: surface, border: `1px solid ${t.border}`, borderRadius: 14, overflow: 'hidden', boxShadow: isDark ? '0 30px 60px -30px rgba(0,0,0,0.6)' : '0 30px 60px -30px rgba(11,20,56,0.25)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 14px', borderBottom: `1px solid ${t.border}`, background: isDark ? '#0A0F2E' : '#F8F8FB' }}>
                <span style={{ width: 9, height: 9, borderRadius: 999, background: '#FF5F57' }} />
                <span style={{ width: 9, height: 9, borderRadius: 999, background: '#FEBC2E' }} />
                <span style={{ width: 9, height: 9, borderRadius: 999, background: '#28C840' }} />
                <span style={{ marginLeft: 12, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: t.textMuted }}>emprende-catalogo.tecnology-app.com</span>
              </div>
              <div style={{ padding: 22 }}>
                <div style={{ display: 'inline-block', padding: '4px 10px', borderRadius: 999, background: altSurface, fontSize: 10, color: EMPRENDE_PURPLE, fontWeight: 600, marginBottom: 14 }}>⚡ Catálogos digitales</div>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: t.text, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                  Tu tienda en línea, <span style={{ color: EMPRENDE_PURPLE }}>sin complicaciones</span>
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                  <span style={{ padding: '8px 14px', borderRadius: 8, background: EMPRENDE_GREEN, color: '#fff', fontSize: 11, fontWeight: 600 }}>Empezar gratis</span>
                  <span style={{ padding: '8px 14px', borderRadius: 8, border: `1px solid ${t.border}`, color: t.text, fontSize: 11, fontWeight: 600 }}>Ver planes</span>
                </div>
                <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                  {[
                    { src: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=70', alt: 'Zapatos' },
                    { src: 'https://images.unsplash.com/photo-1551803091-e20673f15770?w=300&q=70', alt: 'Ropa de mujer' },
                    { src: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=300&q=70', alt: 'Perfumes' },
                  ].map((p, i) => (
                    <div key={i} style={{ aspectRatio: '1 / 1', borderRadius: 8, border: `1px solid ${t.border}`, overflow: 'hidden', background: altSurface }}>
                      <img src={p.src} alt={p.alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Phone mock overlay */}
            <div style={{ position: 'absolute', right: 0, bottom: 0, width: 160, height: 320, background: '#1A1A1A', borderRadius: 22, padding: 6, boxShadow: '0 30px 50px -20px rgba(0,0,0,0.5)' }}>
              <div style={{ width: '100%', height: '100%', background: surface, borderRadius: 17, overflow: 'hidden', position: 'relative' }}>
                <div style={{ padding: '12px 12px 8px', borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 16, height: 16, borderRadius: 4, background: '#FF6E02', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: '#fff', fontWeight: 700 }}>Z</span>
                  <span style={{ fontSize: 9, fontWeight: 700, color: t.text }}>Zamora Store</span>
                </div>
                <div style={{ padding: 10 }}>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, fontWeight: 700, color: t.text }}>Productos</div>
                  <div style={{ fontSize: 8, color: t.textMuted, marginBottom: 8 }}>1/50 productos</div>
                  <div style={{ background: surface, border: `1px solid ${t.border}`, borderRadius: 8, padding: 8, display: 'flex', gap: 8 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 4, background: '#000', flexShrink: 0, overflow: 'hidden' }}>
                      <img src="assets/product-pushup.png" alt="Tabla push-up" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 8, fontWeight: 700, color: t.text, lineHeight: 1.2 }}>Tabla push-up multifunción</div>
                      <div style={{ display: 'inline-block', padding: '1px 5px', borderRadius: 3, background: '#0B1438', color: '#fff', fontSize: 7, fontWeight: 600, marginTop: 2 }}>Activo</div>
                      <div style={{ fontSize: 7, color: EMPRENDE_PURPLE, marginTop: 3 }}>Normal: ₡18.500</div>
                      <div style={{ fontSize: 7, color: EMPRENDE_GREEN }}>Mayoreo: ₡14.900</div>
                    </div>
                  </div>
                  <div style={{ marginTop: 10, padding: '8px 10px', borderRadius: 8, background: EMPRENDE_GREEN, color: '#fff', fontSize: 9, fontWeight: 700, textAlign: 'center' }}>
                    ◯ Catálogo minorista
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="tapA-emprende-features" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: t.border, border: `1px solid ${t.border}`, borderRadius: 16, overflow: 'hidden', marginBottom: 60 }}>
          {features.map((f, i) => (
            <div key={i} style={{ padding: 24, background: surface }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: altSurface, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                <EmprendeIcon k={f.ic} color={EMPRENDE_PURPLE} size={20} />
              </div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15, color: t.text, marginBottom: 6, letterSpacing: '-0.01em' }}>{f.t}</div>
              <div style={{ fontSize: 13, color: t.textMuted, lineHeight: 1.5 }}>{f.d}</div>
            </div>
          ))}
        </div>

        {/* Plans strip */}
        <div style={{ padding: '32px 32px 28px', borderRadius: 16, background: surface, border: `1px solid ${t.border}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 22, color: t.text, letterSpacing: '-0.02em' }}>
                {lang === 'en' ? 'Plans for every stage' : 'Planes para cada etapa'}
              </div>
              <div style={{ fontSize: 13, color: t.textMuted, marginTop: 4 }}>
                {lang === 'en' ? 'Start free, scale when you need to. No commitment.' : 'Empieza gratis, escala cuando lo necesites. Sin permanencia.'}
              </div>
            </div>
            <a href={`${EMPRENDE_URL}#planes`} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: EMPRENDE_PURPLE, textDecoration: 'none', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>
              {lang === 'en' ? 'Compare all →' : 'Comparar todos →'}
            </a>
          </div>
          <div className="tapA-emprende-plans" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
            {EMPRENDE_PLANS.map((p, i) => (
              <div key={i} style={{ padding: '18px 16px', borderRadius: 12, border: `1.5px solid ${p.featured ? EMPRENDE_PURPLE : t.border}`, background: p.featured ? altSurface : surface, position: 'relative' }}>
                {p.tag && (
                  <span style={{ position: 'absolute', top: -10, left: 14, padding: '3px 8px', borderRadius: 6, background: p.featured ? EMPRENDE_PURPLE : t.text, color: '#fff', fontSize: 9, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{p.tag}</span>
                )}
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 14, color: t.text, marginBottom: 6 }}>{p.name}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 22, color: p.featured ? EMPRENDE_PURPLE : t.text, letterSpacing: '-0.02em' }}>{p.price}</span>
                  <span style={{ fontSize: 11, color: t.textMuted }}>/mes</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

Object.assign(window, { EmprendeSection });
