export function TeamSection() {
  const team = [
    { initials: 'DD', name: 'David Douek',   role: 'Founder & Chief Digital Officer',   bio: 'David has nearly two decades of experience in marketing across various industries and specializes in business strategy, project management, product strategy & digital marketing support to B2B industries. His team is located in Switzerland and across Europe.' },
    { initials: 'SM', name: 'Sophie Mercier', role: 'Senior Digital Consultant',        bio: 'Sophie leads omnichannel engagements for European pharma clients with a focus on analytics instrumentation and content performance.' },
    { initials: 'LR', name: 'Luca Rossi',     role: 'Analytics Lead',                   bio: 'Luca builds reporting frameworks that turn messy campaign data into clear course-corrections for brand teams.' },
  ];
  return (
    <section style={teamStyles.wrap}>
      <div style={teamStyles.inner}>
        <h2 style={teamStyles.h2}>Meet the <span style={teamStyles.accent}>Wingmen</span></h2>
        <div style={teamStyles.grid}>
          {team.map(p => (
            <div key={p.name} style={teamStyles.card}>
              <div style={teamStyles.avatar}>
                <div style={teamStyles.brush}/>
                <div style={teamStyles.photo}>{p.initials}</div>
              </div>
              <h4 style={teamStyles.name}>{p.name}</h4>
              <div style={teamStyles.role}>{p.role}</div>
              <p style={teamStyles.bio}>{p.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const teamStyles = {
  wrap: { background: '#fff', padding: '80px 0' },
  inner: { maxWidth: 1200, margin: '0 auto', padding: '0 32px' },
  h2: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 34, letterSpacing: '-0.015em', color: '#0E0F14', margin: '0 0 32px', textAlign: 'center' },
  accent: { color: 'var(--phamax-red)' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 },
  card: { background: 'var(--phamax-ink)', color: '#fff', padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' },
  avatar: { position: 'relative', width: 108, height: 108, marginBottom: 20 },
  brush:  { position: 'absolute', inset: '-6px -14px', background: 'var(--phamax-red)', clipPath: 'polygon(6% 30%, 18% 8%, 46% 4%, 78% 14%, 96% 42%, 92% 76%, 68% 98%, 28% 96%, 4% 72%)' },
  photo:  { position: 'absolute', inset: 0, borderRadius: 999, overflow: 'hidden', background: 'linear-gradient(160deg,#C9A383 0%, #8B6348 100%)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff', fontSize: 32, paddingBottom: 8 },
  name: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: '#fff', margin: 0 },
  role: { fontFamily: 'var(--font-body)', fontSize: 13, color: '#BFC2D1', margin: '4px 0 14px' },
  bio:  { fontFamily: 'var(--font-body)', fontSize: 13, color: '#BFC2D1', lineHeight: 1.55, margin: 0 },
};
