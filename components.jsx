// ============================================================
// Tradepoint — shared primitives, icons, Nav, Hero, DemoModal
// ============================================================

// --- Inline Lucide-style icons (1.5px stroke, currentColor) ---
const ICONS = {
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'arrow-down': '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  'line-chart': '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>',
  'menu': '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'activity': '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  'sliders': '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
  'layers': '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z"/><path d="m9 12 2 2 4-4"/>',
  'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'ban': '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
};
function Icon({ name, size = 20, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={style} aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] || '' }} />
  );
}

// --- Eyebrow with optional index ---
function Eyebrow({ idx, children, accent = true }) {
  return (
    <span className={'tp-eyebrow' + (accent ? ' tp-eyebrow--accent' : '')}>
      {idx && <span className="idx">{idx}</span>}
      {idx && <span aria-hidden="true">·</span>}
      {children}
    </span>
  );
}

// --- Scroll-reveal wrapper ---
function Reveal({ children, delay = 0, className = '', as = 'div', style = {} }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { el.classList.add('in'); io.unobserve(el); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Tag = as;
  return (
    <Tag ref={ref} className={'reveal ' + className} style={{ transitionDelay: delay + 'ms', ...style }}>
      {children}
    </Tag>
  );
}

// --- Section eyebrow + heading head block ---
function SectionHead({ idx, label, title, sub, center }) {
  return (
    <div className={'section__head' + (center ? ' section__head--center' : '')}>
      <Eyebrow idx={idx}>{label}</Eyebrow>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

// ============================================================
// NAV
// ============================================================
function Nav({ onBook }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [
    ['Product', '#top'], ['How It Works', '#how'], ['Security', '#security'],
    ['For Founders', '#built-for'], ['For VCs', '#built-for'], ['Resources', '#platform'],
  ];
  return (
    <header className="nav" data-scrolled={scrolled}>
      <div className="tp-container nav__inner">
        <a className="nav__brand" href="#top" aria-label="Tradepoint home">
          <img src={(window.__resources && window.__resources.lockup) || 'assets/tradepoint-lockup.svg'} alt="Tradepoint" />
        </a>
        <nav className="nav__links" aria-label="Primary">
          {links.map(([l, h], i) => (
            <a key={l + i} href={h} className={i === 0 ? 'active' : ''}>{l}</a>
          ))}
        </nav>
        <div className="nav__actions">
          <button className="btn btn--ghost">Sign In</button>
          <button className="btn btn--primary" onClick={onBook}>Book a Discovery Call</button>
        </div>
        <button className="nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <Icon name={open ? 'x' : 'menu'} size={24} />
        </button>
      </div>
      {open && (
        <div className="nav__mobile">
          {links.map(([l, h], i) => (
            <a key={l + i} href={h} onClick={() => setOpen(false)}>{l}</a>
          ))}
          <div className="nav__mobile-actions">
            <button className="btn btn--secondary" onClick={() => { setOpen(false); }}>Sign In</button>
            <button className="btn btn--primary" onClick={() => { setOpen(false); onBook(); }}>Book a Discovery Call</button>
          </div>
        </div>
      )}
    </header>
  );
}

// ============================================================
// HERO — release-gate data viz
// ============================================================
function ReleaseGate() {
  const N = 40;
  const threshold = 0.6;
  const seed = (i) => 0.34 + 0.4 * (0.5 + 0.5 * Math.sin(i * 0.45));
  const [bars, setBars] = React.useState(() => Array.from({ length: N }, (_, i) => seed(i)));
  const reduce = React.useRef(
    typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  React.useEffect(() => {
    if (reduce.current) return;
    let raf, t = 0;
    const tick = () => {
      t += 0.04;
      setBars(prev => prev.map((_, i) =>
        0.34 + 0.4 * (0.5 + 0.5 * Math.sin(i * 0.42 + t)) + 0.07 * Math.sin(t * 1.7 + i * 1.3)
      ));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const releasedCount = bars.filter(h => h > threshold).length;
  const gateActive = releasedCount > N * 0.4;
  return (
    <div className="gate card" role="img" aria-label="Live visualization: token supply releases only when buy pressure crosses the gate threshold.">
      <div className="gate__head">
        <span className="tp-eyebrow">Order book · buy pressure</span>
        <span className="chip chip--bid">
          <span className="dot" style={{ background: 'var(--success)' }}></span>
          {gateActive ? 'Gate active' : 'Holding'}
        </span>
      </div>
      <div className="gate__chart">
        <div className={'gate__thresh' + (gateActive ? ' active' : '')} style={{ bottom: (threshold * 100) + '%' }}>
          <span>release gate</span>
        </div>
        {bars.map((h, i) => {
          const releasing = h > threshold;
          return (
            <div key={i} className="gate__bar"
              style={{
                height: (Math.min(h, 1) * 100) + '%',
                background: releasing ? 'var(--brand-primary)' : 'rgba(255,77,94,0.4)',
                opacity: releasing ? 1 : 0.7,
              }} />
          );
        })}
      </div>
      <div className="gate__legend">
        <div><span className="k">Buy pressure</span><span className="v" style={{ color: 'var(--success)' }}>{(60 + releasedCount).toFixed(0)}%</span></div>
        <div><span className="k">Gate active</span><span className="v" style={{ color: gateActive ? 'var(--brand-soft)' : 'var(--text-tertiary)' }}>{gateActive ? 'open' : 'closed'}</span></div>
        <div><span className="k">Supply released</span><span className="v">{gateActive ? 'into bid' : 'held'}</span></div>
      </div>
    </div>
  );
}

function Hero({ onBook }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true"></div>
      <div className="tp-container hero__inner">
        <div className="hero__copy">
          <Eyebrow>Algorithmic Token Distribution · By Yellow Capital</Eyebrow>
          <h1 className="hero__title" id="hero-title">Unlocks without dumps.</h1>
          <p className="hero__sub">
            The only platform that releases token supply when the market can absorb it.
            Non-custodial. KYC-compliant. Built on nine years of live market-making infrastructure.
          </p>
          <div className="hero__cta">
            <button className="btn btn--primary btn--lg" onClick={onBook}>Book a discovery call</button>
            <a className="btn btn--secondary btn--lg" href="#how"><Icon name="line-chart" size={16} />See how the algorithm works</a>
          </div>
          <p className="hero__trust">
            Trade-permission APIs only · No custody · FinCEN-registered · MiCA-ready
          </p>
        </div>
        <Reveal delay={120}><ReleaseGate /></Reveal>
      </div>
    </section>
  );
}

// ============================================================
// DEMO / DISCOVERY-CALL MODAL
// ============================================================
function DemoModal({ open, onClose }) {
  const [step, setStep] = React.useState(0);
  const [form, setForm] = React.useState({ email: '', token: '', role: 'Token founder' });
  React.useEffect(() => {
    if (open) { setStep(0); document.body.style.overflow = 'hidden'; }
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  React.useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  if (!open) return null;
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const roles = ['Token founder', 'VC / Fund', 'Hedge fund', 'Exchange'];
  return (
    <div className="modal" onMouseDown={onClose} id="book-call">
      <div className="modal__panel" onMouseDown={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Book a discovery call">
        <button className="modal__close" aria-label="Close" onClick={onClose}><Icon name="x" size={20} /></button>
        {step === 0 ? (
          <React.Fragment>
            <Eyebrow>Book a discovery call</Eyebrow>
            <h3 className="modal__h">A 30-minute review.</h3>
            <p className="modal__p">We review your unlock schedule, flag the highest-risk events, and show you exactly what Tradepoint would do differently. No sales script.</p>
            <label className="field">
              <span>Work email</span>
              <input type="email" placeholder="name@fund.com" value={form.email}
                onChange={e => set('email', e.target.value)} />
            </label>
            <label className="field">
              <span>Token ticker (optional)</span>
              <input type="text" placeholder="$TRADE" value={form.token}
                onChange={e => set('token', e.target.value)} />
            </label>
            <div className="field">
              <span>You are a</span>
              <div className="seg">
                {roles.map(r => (
                  <button key={r} className={'seg__btn' + (form.role === r ? ' active' : '')}
                    onClick={() => set('role', r)}>{r}</button>
                ))}
              </div>
            </div>
            <button className="btn btn--primary" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
              disabled={!form.email}
              onClick={() => setStep(1)}>Request the call<Icon name="arrow-right" size={16} /></button>
            <p className="modal__fine">Non-custodial. We only ever request trade-permission keys — never withdrawal.</p>
          </React.Fragment>
        ) : (
          <div className="modal__done">
            <div className="modal__check"><Icon name="check" size={26} /></div>
            <h3 className="modal__h">Request received.</h3>
            <p className="modal__p">A member of the team will reach {form.email || 'you'} within one business
              day to schedule your {form.token ? form.token + ' ' : ''}discovery call.</p>
            <button className="btn btn--secondary" style={{ justifyContent: 'center' }} onClick={onClose}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { Icon, Eyebrow, Reveal, SectionHead, Nav, Hero, ReleaseGate, DemoModal });
