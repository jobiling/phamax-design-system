export function ContactSection() {
  const [sent, setSent] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', email: '', company: '', msg: '' });
  const on = (k) => (e) => setForm(s => ({ ...s, [k]: e.target.value }));
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <section style={cStyles.wrap}>
      <div style={cStyles.inner}>
        <div>
          <h2 style={cStyles.h2}>Let's <span style={cStyles.accent}>Talk</span></h2>
          <p style={cStyles.lead}>Tell us where your digital efforts stand today. We'll come back within two working days with concrete next steps — no sales pitch.</p>
          <ul style={cStyles.list}>
            <li>Based in Switzerland, working across Europe</li>
            <li>Senior consultants only</li>
            <li>Pharma and healthcare specialists</li>
          </ul>
        </div>
        {sent ? (
          <div style={cStyles.card}>
            <h3 style={cStyles.thx}>Thank you.</h3>
            <p style={cStyles.p}>We've received your message and will be in touch shortly.</p>
          </div>
        ) : (
          <form onSubmit={submit} style={cStyles.card}>
            <div style={cStyles.field}><label style={cStyles.label}>Name</label><input style={cStyles.input} value={form.name} onChange={on('name')} placeholder="Jane Müller" required/></div>
            <div style={cStyles.field}><label style={cStyles.label}>Email</label><input type="email" style={cStyles.input} value={form.email} onChange={on('email')} placeholder="you@company.com" required/></div>
            <div style={cStyles.field}><label style={cStyles.label}>Company</label><input style={cStyles.input} value={form.company} onChange={on('company')} placeholder="Pharma Co."/></div>
            <div style={cStyles.field}><label style={cStyles.label}>How can we help?</label><textarea style={{...cStyles.input, minHeight: 90, fontFamily: 'var(--font-body)'}} value={form.msg} onChange={on('msg')} placeholder="Briefly describe your goal"/></div>
            <button type="submit" style={cStyles.btn}>Send message</button>
          </form>
        )}
      </div>
    </section>
  );
}

const cStyles = {
  wrap: { background: '#F4F4F6', padding: '80px 0' },
  inner: { maxWidth: 1200, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 },
  h2: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 34, letterSpacing: '-0.015em', color: '#0E0F14', margin: '0 0 12px' },
  accent: { color: 'var(--phamax-red)' },
  lead: { fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--fg-2)', lineHeight: 1.55, margin: '0 0 18px' },
  list: { margin: 0, paddingLeft: 18, fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--fg-2)', lineHeight: 1.8 },
  card: { background: '#fff', padding: 28, borderRadius: 10, boxShadow: '0 4px 10px rgba(17,20,34,.07), 0 2px 4px rgba(17,20,34,.05)', display: 'flex', flexDirection: 'column', gap: 14 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 12, color: 'var(--fg-2)', letterSpacing: '.04em' },
  input: { fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--fg-1)', padding: '10px 12px', border: '1px solid var(--border-strong)', borderRadius: 6, background: '#fff', outline: 'none' },
  btn: { alignSelf: 'flex-start', background: 'var(--phamax-red)', color: '#fff', border: 'none', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, padding: '12px 22px', borderRadius: 6, cursor: 'pointer', marginTop: 4 },
  thx: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, color: 'var(--phamax-red)', margin: '0 0 6px' },
  p: { fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--fg-2)' },
};
