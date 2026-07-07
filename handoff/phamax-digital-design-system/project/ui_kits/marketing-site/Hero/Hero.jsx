export function Hero() {
  return (
    <section style={heroStyles.wrap}>
      <div style={heroStyles.inner}>
        <h1 style={heroStyles.headline}>
          Healthcare Companies Have Untapped Digital <span style={heroStyles.accent}>Potential</span>.<br/>
          Our Digital Wingmen Turn It Into <span style={heroStyles.accent}>Performance</span>
        </h1>
        <p style={heroStyles.sub}>
          We uncover the hidden potential of your digital efforts and support you across all your e-streams.
        </p>
        <button style={heroStyles.btn}>How we do it ⌄</button>
      </div>
      <svg viewBox="0 0 1440 340" preserveAspectRatio="none" style={heroStyles.wave}>
        <path fill="#7E1817" d="M0,130 C260,70 480,260 720,190 C920,130 1100,180 1440,160 L1440,340 L0,340 Z"/>
        <path fill="#E12A26" d="M0,200 C240,290 460,140 720,180 C960,220 1180,300 1440,240 L1440,340 L0,340 Z"/>
      </svg>
    </section>
  );
}

const heroStyles = {
  wrap: { position: 'relative', paddingTop: 80, paddingBottom: 0, overflow: 'hidden', background: '#fff' },
  inner: { maxWidth: 900, margin: '0 auto', padding: '0 32px', textAlign: 'center' },
  headline: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 44, lineHeight: 1.15, letterSpacing: '-0.015em', color: '#0E0F14', margin: '0 0 20px', textWrap: 'balance' },
  accent: { color: 'var(--phamax-red)' },
  sub: { fontFamily: 'var(--font-body)', fontSize: 17, color: 'var(--fg-2)', margin: '0 auto 28px', maxWidth: 640 },
  btn: { background: 'var(--phamax-red)', color: '#fff', border: 'none', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, padding: '12px 22px', borderRadius: 6, cursor: 'pointer', marginBottom: 40 },
  wave: { display: 'block', width: '100%', height: 280 },
};
