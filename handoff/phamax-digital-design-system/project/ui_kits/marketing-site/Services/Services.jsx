export function Services() {
  const items = [
    { icon: 'git-fork',        title: 'Digital Audits & Suggestions',        body: 'Evaluate content types and architectures. Then suggest actions to optimize digital strategies.' },
    { icon: 'clipboard-check', title: 'Agency Management & Selection',       body: 'Evaluate and challenge agencies. Manage performance by setting the right KPIs.' },
    { icon: 'shopping-cart',   title: 'Online Sales Strategy',               body: 'Support online sales projects, including the decisions about how and where to sell, going for optimal e-commerce platforms, etc.' },
    { icon: 'target',          title: 'Omnichannel Strategy',                body: 'Recommend channel selection, target audience, messaging and more, to improve digital presence and customer engagement.' },
    { icon: 'bar-chart-3',     title: 'Analytics & Support',                 body: 'Analyze & explain how each of your tools and channels is performing and, if needed, support you in the required course corrections.' },
    { icon: 'presentation',    title: 'Project Management & Performance Measurement', body: 'End to end project management and reporting implementation support.' },
  ];

  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  return (
    <section style={svcStyles.wrap}>
      <div style={svcStyles.inner}>
        <div style={svcStyles.intro}>
          <h2 style={svcStyles.h2}>Get Help <span style={svcStyles.accent}>Where</span> You Need It</h2>
          <p style={svcStyles.lead}>You take care of improving the life of your patients, we take care of making your digital marketing shine</p>
        </div>
        <div style={svcStyles.layout}>
          <div style={svcStyles.grid}>
            {items.map(it => (
              <div key={it.title} style={svcStyles.item}>
                <i data-lucide={it.icon} width="26" height="26" style={{color:'#0E0F14'}}></i>
                <h4 style={svcStyles.h4}>{it.title}</h4>
                <p style={svcStyles.p}>{it.body}</p>
              </div>
            ))}
          </div>
          <aside style={svcStyles.aside}>
            <h3 style={svcStyles.asideH}>We Bridge The Gap Between Potential And Performance</h3>
            <button style={svcStyles.btn}>Contact Us</button>
          </aside>
        </div>
      </div>
    </section>
  );
}

const svcStyles = {
  wrap: { background: '#F4F4F6', padding: '80px 0' },
  inner: { maxWidth: 1200, margin: '0 auto', padding: '0 32px' },
  intro: { marginBottom: 40 },
  h2: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 34, letterSpacing: '-0.015em', color: '#0E0F14', margin: '0 0 12px' },
  accent: { color: 'var(--phamax-red)' },
  lead: { fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--fg-2)', margin: 0 },
  layout: { display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 32, alignItems: 'stretch' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px 40px' },
  item: { display: 'flex', flexDirection: 'column', gap: 6 },
  h4: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: '#0E0F14', margin: '6px 0 4px', lineHeight: 1.25 },
  p:  { fontFamily: 'var(--font-body)', fontSize: 13.5, color: 'var(--fg-2)', lineHeight: 1.55, margin: 0 },
  aside: { background: 'var(--phamax-ink)', color: '#fff', padding: 36, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 20 },
  asideH: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: '#fff', margin: 0, lineHeight: 1.25 },
  btn: { background: 'var(--phamax-red)', color: '#fff', border: 'none', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, padding: '12px 26px', borderRadius: 6, cursor: 'pointer' },
};
