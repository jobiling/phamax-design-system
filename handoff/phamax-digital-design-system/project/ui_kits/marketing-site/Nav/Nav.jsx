export function Nav() {
  const [active, setActive] = React.useState('HOME');
  const links = ['HOME', 'ACADEMY', 'ABOUT US', 'CONTACT'];
  return (
    <header style={navStyles.wrap}>
      <div style={navStyles.inner}>
        <img src={(window.__resources && window.__resources.logo) || "../../../assets/phamax-digital-logo.svg"} alt="phamax Digital" style={navStyles.logo}/>
        <nav style={navStyles.links}>
          {links.map(l => (
            <a key={l} href="#" onClick={e => { e.preventDefault(); setActive(l); }}
               style={{...navStyles.link, color: active === l ? 'var(--phamax-red)' : 'var(--fg-1)'}}>{l}</a>
          ))}
          <a href="#" style={navStyles.cta}>SCHEDULE A CALL</a>
        </nav>
      </div>
    </header>
  );
}

const navStyles = {
  wrap: { position: 'sticky', top: 0, zIndex: 50, background: '#fff', borderBottom: '1px solid var(--border-subtle)' },
  inner: { maxWidth: 1200, margin: '0 auto', height: 84, padding: '0 32px', display: 'flex', alignItems: 'center' },
  logo: { height: 40 },
  links: { marginLeft: 'auto', display: 'flex', gap: 28, alignItems: 'center' },
  link: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, letterSpacing: '.12em', textDecoration: 'none' },
  cta: { background: 'var(--phamax-red)', color: '#fff', padding: '10px 18px', borderRadius: 6, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, letterSpacing: '.08em', textDecoration: 'none' },
};
