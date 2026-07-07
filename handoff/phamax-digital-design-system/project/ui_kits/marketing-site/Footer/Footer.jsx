export function Footer() {
  return (
    <footer style={fStyles.wrap}>
      <div style={fStyles.inner}>
        <div style={fStyles.left}>
          <img src={(window.__resources && window.__resources.logo) || "../../../assets/phamax-digital-logo.svg"} style={fStyles.logo}/>
          <p style={fStyles.tag}>Digital wingmen for healthcare companies. Based in Switzerland.</p>
        </div>
        <div style={fStyles.cols}>
          <div><div style={fStyles.ch}>Company</div><a style={fStyles.link} href="#">About</a><a style={fStyles.link} href="#">Academy</a><a style={fStyles.link} href="#">Contact</a></div>
          <div><div style={fStyles.ch}>Services</div><a style={fStyles.link} href="#">Digital audits</a><a style={fStyles.link} href="#">Omnichannel</a><a style={fStyles.link} href="#">Analytics</a></div>
          <div><div style={fStyles.ch}>Legal</div><a style={fStyles.link} href="#">Imprint</a><a style={fStyles.link} href="#">Privacy</a></div>
        </div>
      </div>
      <div style={fStyles.bottom}>© {new Date().getFullYear()} phamax Digital · All rights reserved</div>
    </footer>
  );
}

const fStyles = {
  wrap: { background: 'var(--phamax-ink)', color: '#BFC2D1', padding: '56px 0 20px' },
  inner: { maxWidth: 1200, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '1.4fr 2fr', gap: 40 },
  left: { display: 'flex', flexDirection: 'column', gap: 14 },
  logo: { height: 36, filter: 'invert(1) hue-rotate(180deg) saturate(0)' },
  tag: { fontFamily: 'var(--font-body)', fontSize: 13, color: '#BFC2D1', margin: 0, maxWidth: 280 },
  cols: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 },
  ch: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 12, color: '#fff', letterSpacing: '.14em', textTransform: 'uppercase', marginBottom: 10 },
  link: { display: 'block', fontFamily: 'var(--font-body)', fontSize: 13.5, color: '#BFC2D1', textDecoration: 'none', padding: '4px 0' },
  bottom: { maxWidth: 1200, margin: '40px auto 0', padding: '16px 32px 0', borderTop: '1px solid var(--border-ink)', fontFamily: 'var(--font-mono)', fontSize: 11, color: '#6B6E7C', letterSpacing: '.04em' },
};
