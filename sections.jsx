// ============================================================
// Tradepoint — page sections 3–9 + footer
// ============================================================

// --- Section 3: Problem Frame ---
function Problem() {
  const stats = [
  { num: '5,000', plus: '+', k: 'Tokens with active unlocks', c: 'live projects facing this problem today' },
  { num: '300–500', plus: '', k: 'Unlock events / month', c: 'recurring, predictable destruction' },
  { num: '<5', plus: '%', k: 'Use structured distribution', c: 'the market gap is wide open' }];

  return (
    <section className="section" id="problem" aria-labelledby="problem-title">
      <div className="tp-container problem__inner">
        <div className="problem__copy">
          <Reveal>
            <Eyebrow idx="01">The Problem</Eyebrow>
            <h2 id="problem-title">Every vesting schedule is a liability waiting to detonate.</h2>
            <p>When tokens unlock, holders dump simultaneously. Charts collapse 20–50%. Investor
              trust evaporates. The market-making industry has no native solution — only opaque
              OTC desks and manual TWAP orders managed by humans under pressure.</p>
          </Reveal>
        </div>
        <div className="problem__stats">
          {stats.map((s, i) =>
          <React.Fragment key={i}>
              {i > 0 && <hr className="hr" />}
              <Reveal delay={i * 80} as="div" className="stat">
                <div className="stat__num">{s.num}<em>{s.plus}</em></div>
                <div className="stat__k">{s.k}</div>
                <div className="stat__c">{s.c}</div>
              </Reveal>
            </React.Fragment>
          )}
        </div>
      </div>
    </section>);

}

// --- Section 4: How It Works ---
function HowItWorks() {
  const steps = [
  { n: '01', t: 'Connect', d: 'Project and investors link their exchange accounts via Tradepoint-Connect API. We require Trade permissions only. Withdrawal access is explicitly rejected by our integration layer. Assets remain in investor custody at all times.' },
  { n: '02', t: 'Monitor', d: 'The algorithm continuously analyzes order book depth, recent volume, and buy-side pressure across connected venues. It does not place market orders. It does not move price. It waits.' },
  { n: '03', t: 'Release', d: 'When organic demand crosses the threshold, the algorithm releases a calibrated portion of unlocked supply into that demand. The chart absorbs the supply instead of collapsing under it.' }];

  return (
    <section className="section" id="how" aria-labelledby="how-title" style={{ background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="tp-container">
        <Reveal>
          <SectionHead idx="02" label="How It Works" title="The algorithm only sells into demand."
          sub="Tradepoint monitors the order book in real time. Supply is released only when organic buy pressure exceeds the configured threshold — never on a fixed schedule, never against thin depth." center />
        </Reveal>
        <div className="algo__grid">
          {steps.map((s, i) =>
          <Reveal key={s.n} delay={i * 80} as="div" className="algo__step card">
              <div className="algo__num"><b>{s.n}</b> / {s.t.toUpperCase()}</div>
              <div className="algo__t">{s.t}</div>
              <p className="algo__d">{s.d}</p>
            </Reveal>
          )}
        </div>
        <p className="algo__foot">No custody. No market manipulation. Fully auditable. Compliant with MiCA and US regulatory frameworks.</p>
      </div>
    </section>);

}

// --- Section 5: Security Architecture ---
function Security() {
  const granted = ['Place trades on connected pairs', 'Read order book and balance data', 'Cancel open orders'];
  const rejected = ['Withdraw funds to any address', 'Transfer between accounts', 'Modify account settings or API keys'];
  return (
    <section className="section" id="security" aria-labelledby="sec-title">
      <div className="tp-container sec__inner">
        <div className="sec__copy">
          <Reveal>
            <Eyebrow idx="03">Security</Eyebrow>
            <h2 id="sec-title">Trade permissions. Nothing else.</h2>
            <p>Tradepoint-Connect is the integration layer between the platform and your exchange
              accounts. It is architecturally incapable of moving funds — by design, not by promise.</p>
            <p className="sec__compliance">FinCEN-registered (US) · MiCA-ready (EU) · SOC 2 controls in progress</p>
          </Reveal>
        </div>
        <Reveal delay={100}>
          <div className="card perms" style={{ padding: 0 }}>
            <div className="perms__group">
              <div className="perms__label perms__label--ok"><Icon name="check" size={14} />Granted</div>
              {granted.map((g, i) =>
              <div key={i} className="perms__row perms__row--ok"><Icon name="check" size={18} />{g}</div>
              )}
            </div>
            <div className="perms__group">
              <div className="perms__label perms__label--no"><Icon name="ban" size={14} />Explicitly Rejected</div>
              {rejected.map((r, i) =>
              <div key={i} className="perms__row perms__row--no"><Icon name="x" size={18} />{r}</div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>);

}

// --- Section 6: Built For ---
function BuiltFor() {
  const founders = [
  'Manage TGE unlocks, cliff releases, and ongoing vesting from one portal',
  'Coordinate VC, team, and community distributions on a single compliant rail',
  'Real-time visibility into every release — no opaque OTC, no rogue selling',
  'Maintain healthy depth and chart integrity through every unlock event'];

  const vcs = [
  'Avoid the post-unlock race-to-the-bottom that destroys remaining position value',
  'Proportional, fair liquidation environment across all unlocking investors',
  'LP-ready reporting and full execution audit trail',
  'Multi-project portfolio management from a single institutional dashboard'];

  return (
    <section className="section" id="built-for" aria-labelledby="built-title" style={{ background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="tp-container">
        <Reveal>
          <SectionHead idx="04" label="Built For" title="One platform. Two aligned interests."
          sub="Tradepoint resolves the conflict at the heart of every token unlock: founders want a stable chart, investors want a fair exit. Both win when supply meets demand." center />
        </Reveal>
        <div className="built__grid">
          <Reveal as="div" className="card card--hover built__card">
            <Eyebrow>For Token Founders</Eyebrow>
            <h3>Protect the chart. Preserve trust.</h3>
            <ul className="built__list">{founders.map((b, i) => <li key={i}>{b}</li>)}</ul>
          </Reveal>
          <Reveal delay={80} as="div" className="card card--hover built__card">
            <Eyebrow>For VCs &amp; Hedge Funds</Eyebrow>
            <h3>Exit proportionally. Without the race.</h3>
            <ul className="built__list">{vcs.map((b, i) => <li key={i}>{b}</li>)}</ul>
          </Reveal>
        </div>
      </div>
    </section>);

}

// --- Section 7: Beyond Distribution / Platform ---
function Platform() {
  const cards = [
  { icon: 'activity', t: 'Behavioral Analytics', d: 'Off-chain investor profiling and holder pattern analysis — visibility into the data centralized exchanges typically keep private.', badge: 'Live', live: true },
  { icon: 'sliders', t: 'Self-Serve Market Making', d: 'A transparent, user-controlled bot interface for smaller projects. Glass-box parameters, real-time visibility, no opaque MM black boxes.', badge: 'In development', live: false },
  { icon: 'layers', t: 'OTC & Airdrop Campaigns', d: 'Structured capital raises and community distributions through the same KYC-gated, compliance-ready infrastructure.', badge: 'Live', live: true }];

  return (
    <section className="section" id="platform" aria-labelledby="plat-title">
      <div className="tp-container">
        <Reveal>
          <SectionHead idx="05" label="Platform" title="Distribution is the entry point. Not the ceiling." center />
        </Reveal>
        <div className="plat__grid">
          {cards.map((c, i) =>
          <Reveal key={i} delay={i * 80} as="div" className="plat__card">
              <span className={'plat__badge ' + (c.live ? 'plat__badge--live' : 'plat__badge--dev')}>{c.badge}</span>
              <div className="plat__icon"><Icon name={c.icon} size={22} /></div>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

// --- Section 8: Backed By Yellow Capital ---
function BackedBy() {
  const team = [
  { name: 'Alexis Sirkia', role: 'Founder & Chairman', cred: 'Ex-GSR' },
  { name: 'Diego Martin', role: 'Chief Executive Officer', cred: 'Ex-Renault Group' },
  { name: 'Laurian Russo', role: 'Head of Technology & Trading', cred: 'Ex-GSR · Ex-Laser Digital' },
  { name: 'Bakhtiyar Mammadov', role: 'Chief Financial Officer', cred: 'Ex-PwC' }];

  return (
    <section className="section" id="backed" aria-labelledby="backed-title" style={{ background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="tp-container backed__inner">
        <div className="backed__copy">
          <Reveal>
            <Eyebrow idx="06">Backed By</Eyebrow>
            <h2 id="backed-title">Built on nine years of institutional market-making.</h2>
            <p>Tradepoint is the product layer of Yellow Capital — a regulated, crypto-native market
              maker active in 15+ countries with 100+ projects supported since 2017. The platform is
              built and operated by the same team that runs Yellow Capital's live trading desk.</p>
            <p className="backed__note">Yellow Capital is a FinCEN-registered market maker. Tradepoint operates under the same compliance framework.</p>
          </Reveal>
        </div>
        <div className="team__grid">
          {team.map((m, i) =>
          <Reveal key={i} delay={i * 60} as="div" className="card team__card">
              <p className="team__name">{m.name}</p>
              <p className="team__role">{m.role}</p>
              <p className="team__cred">{m.cred}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

// --- Section 9: Final CTA ---
function FinalCTA({ onBook }) {
  return (
    <section className="final" id="contact" aria-labelledby="final-title">
      <div className="final__glow" aria-hidden="true"></div>
      <div className="final__inner">
        <Reveal>
          <Eyebrow>Ready To Talk</Eyebrow>
          <h2 className="final__h" id="final-title">What did your last unlock cost you?</h2>
          <p className="final__sub">A 30-minute discovery call. We review your unlock schedule, identify the highest-risk events, and show you exactly what Tradepoint would do differently.
          </p>
          <div className="final__cta">
            <button className="btn btn--primary btn--lg" style={{ height: 56, padding: '0 32px' }} onClick={onBook}>Book a discovery call</button>
            <p className="final__mail">Or write to us — <a href="mailto:capital@yellow.com">capital@yellow.com</a></p>
          </div>
        </Reveal>
      </div>
    </section>);

}

// --- Footer ---
function Footer({ onBook }) {
  const cols = [
  { h: 'Product', links: ['How It Works', 'Security', 'For Founders', 'For VCs', 'Platform'] },
  { h: 'Company', links: ['About Yellow Capital', 'Team', 'Careers', 'Press'] }];

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="tp-container footer__grid">
          <div className="footer__brand">
            <img src={(window.__resources && window.__resources.lockup) || 'assets/tradepoint-lockup.svg'} alt="Tradepoint" />
            <p>Tradepoint is the algorithmic distribution platform by Yellow Capital. Built for token founders and institutional investors.</p>
          </div>
          {cols.map((c) =>
          <div key={c.h} className="footer__col">
              <div className="footer__col-h">{c.h}</div>
              {c.links.map((l) => <a key={l} href="#top">{l}</a>)}
            </div>
          )}
          <div className="footer__col">
            <div className="footer__col-h">Connect</div>
            <a href="#book-call" onClick={(e) => {e.preventDefault();onBook();}}>Book a Call</a>
            <a href="mailto:capital@yellow.com">capital@yellow.com</a>
            <a href="#top">Twitter / X</a>
            <a href="#top">LinkedIn</a>
            <a href="#top">Telegram</a>
          </div>
        </div>
      </div>
      <div className="tp-container">
        <div className="footer__base">
          <span>© 2026 Yellow Capital. All rights reserved.</span>
          <div className="footer__base-links">
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
            <a href="#top">Compliance</a>
            <span>FinCEN MSB #XXXXXXX</span>
          </div>
        </div>
      </div>
    </footer>);

}

Object.assign(window, { Problem, HowItWorks, Security, BuiltFor, Platform, BackedBy, FinalCTA, Footer });