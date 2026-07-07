/* @ds-bundle: {"format":4,"namespace":"PhamaxDigitalDesignSystem_369fbf","components":[{"name":"ContactSection","sourcePath":"ui_kits/marketing-site/ContactSection/ContactSection.jsx"},{"name":"Footer","sourcePath":"ui_kits/marketing-site/Footer/Footer.jsx"},{"name":"Hero","sourcePath":"ui_kits/marketing-site/Hero/Hero.jsx"},{"name":"Nav","sourcePath":"ui_kits/marketing-site/Nav/Nav.jsx"},{"name":"Services","sourcePath":"ui_kits/marketing-site/Services/Services.jsx"},{"name":"TeamSection","sourcePath":"ui_kits/marketing-site/TeamSection/TeamSection.jsx"}],"sourceHashes":{"ui_kits/marketing-site/ContactSection/ContactSection.jsx":"5bdbbcae6ad1","ui_kits/marketing-site/Footer/Footer.jsx":"f52fa13ffdf2","ui_kits/marketing-site/Hero/Hero.jsx":"f9d4ef08ac26","ui_kits/marketing-site/Nav/Nav.jsx":"b76cb54daa31","ui_kits/marketing-site/Services/Services.jsx":"d3d2fbc4ad70","ui_kits/marketing-site/TeamSection/TeamSection.jsx":"2c2d14bf7d2e"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.PhamaxDigitalDesignSystem_369fbf = window.PhamaxDigitalDesignSystem_369fbf || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/marketing-site/ContactSection/ContactSection.jsx
try { (() => {
function ContactSection() {
  const [sent, setSent] = React.useState(false);
  const [form, setForm] = React.useState({
    name: '',
    email: '',
    company: '',
    msg: ''
  });
  const on = k => e => setForm(s => ({
    ...s,
    [k]: e.target.value
  }));
  const submit = e => {
    e.preventDefault();
    setSent(true);
  };
  return /*#__PURE__*/React.createElement("section", {
    style: cStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: cStyles.inner
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: cStyles.h2
  }, "Let's ", /*#__PURE__*/React.createElement("span", {
    style: cStyles.accent
  }, "Talk")), /*#__PURE__*/React.createElement("p", {
    style: cStyles.lead
  }, "Tell us where your digital efforts stand today. We'll come back within two working days with concrete next steps \u2014 no sales pitch."), /*#__PURE__*/React.createElement("ul", {
    style: cStyles.list
  }, /*#__PURE__*/React.createElement("li", null, "Based in Switzerland, working across Europe"), /*#__PURE__*/React.createElement("li", null, "Senior consultants only"), /*#__PURE__*/React.createElement("li", null, "Pharma and healthcare specialists"))), sent ? /*#__PURE__*/React.createElement("div", {
    style: cStyles.card
  }, /*#__PURE__*/React.createElement("h3", {
    style: cStyles.thx
  }, "Thank you."), /*#__PURE__*/React.createElement("p", {
    style: cStyles.p
  }, "We've received your message and will be in touch shortly.")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: cStyles.card
  }, /*#__PURE__*/React.createElement("div", {
    style: cStyles.field
  }, /*#__PURE__*/React.createElement("label", {
    style: cStyles.label
  }, "Name"), /*#__PURE__*/React.createElement("input", {
    style: cStyles.input,
    value: form.name,
    onChange: on('name'),
    placeholder: "Jane M\xFCller",
    required: true
  })), /*#__PURE__*/React.createElement("div", {
    style: cStyles.field
  }, /*#__PURE__*/React.createElement("label", {
    style: cStyles.label
  }, "Email"), /*#__PURE__*/React.createElement("input", {
    type: "email",
    style: cStyles.input,
    value: form.email,
    onChange: on('email'),
    placeholder: "you@company.com",
    required: true
  })), /*#__PURE__*/React.createElement("div", {
    style: cStyles.field
  }, /*#__PURE__*/React.createElement("label", {
    style: cStyles.label
  }, "Company"), /*#__PURE__*/React.createElement("input", {
    style: cStyles.input,
    value: form.company,
    onChange: on('company'),
    placeholder: "Pharma Co."
  })), /*#__PURE__*/React.createElement("div", {
    style: cStyles.field
  }, /*#__PURE__*/React.createElement("label", {
    style: cStyles.label
  }, "How can we help?"), /*#__PURE__*/React.createElement("textarea", {
    style: {
      ...cStyles.input,
      minHeight: 90,
      fontFamily: 'var(--font-body)'
    },
    value: form.msg,
    onChange: on('msg'),
    placeholder: "Briefly describe your goal"
  })), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    style: cStyles.btn
  }, "Send message"))));
}
const cStyles = {
  wrap: {
    background: '#F4F4F6',
    padding: '80px 0'
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 32px',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 48
  },
  h2: {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 34,
    letterSpacing: '-0.015em',
    color: '#0E0F14',
    margin: '0 0 12px'
  },
  accent: {
    color: 'var(--phamax-red)'
  },
  lead: {
    fontFamily: 'var(--font-body)',
    fontSize: 15,
    color: 'var(--fg-2)',
    lineHeight: 1.55,
    margin: '0 0 18px'
  },
  list: {
    margin: 0,
    paddingLeft: 18,
    fontFamily: 'var(--font-body)',
    fontSize: 14,
    color: 'var(--fg-2)',
    lineHeight: 1.8
  },
  card: {
    background: '#fff',
    padding: 28,
    borderRadius: 10,
    boxShadow: '0 4px 10px rgba(17,20,34,.07), 0 2px 4px rgba(17,20,34,.05)',
    display: 'flex',
    flexDirection: 'column',
    gap: 14
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6
  },
  label: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 12,
    color: 'var(--fg-2)',
    letterSpacing: '.04em'
  },
  input: {
    fontFamily: 'var(--font-body)',
    fontSize: 14,
    color: 'var(--fg-1)',
    padding: '10px 12px',
    border: '1px solid var(--border-strong)',
    borderRadius: 6,
    background: '#fff',
    outline: 'none'
  },
  btn: {
    alignSelf: 'flex-start',
    background: 'var(--phamax-red)',
    color: '#fff',
    border: 'none',
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 14,
    padding: '12px 22px',
    borderRadius: 6,
    cursor: 'pointer',
    marginTop: 4
  },
  thx: {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 24,
    color: 'var(--phamax-red)',
    margin: '0 0 6px'
  },
  p: {
    fontFamily: 'var(--font-body)',
    fontSize: 14,
    color: 'var(--fg-2)'
  }
};
Object.assign(__ds_scope, { ContactSection });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/ContactSection/ContactSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Footer/Footer.jsx
try { (() => {
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: fStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: fStyles.inner
  }, /*#__PURE__*/React.createElement("div", {
    style: fStyles.left
  }, /*#__PURE__*/React.createElement("img", {
    src: window.__resources && window.__resources.logo || "../../../assets/phamax-digital-logo.svg",
    style: fStyles.logo
  }), /*#__PURE__*/React.createElement("p", {
    style: fStyles.tag
  }, "Digital wingmen for healthcare companies. Based in Switzerland.")), /*#__PURE__*/React.createElement("div", {
    style: fStyles.cols
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: fStyles.ch
  }, "Company"), /*#__PURE__*/React.createElement("a", {
    style: fStyles.link,
    href: "#"
  }, "About"), /*#__PURE__*/React.createElement("a", {
    style: fStyles.link,
    href: "#"
  }, "Academy"), /*#__PURE__*/React.createElement("a", {
    style: fStyles.link,
    href: "#"
  }, "Contact")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: fStyles.ch
  }, "Services"), /*#__PURE__*/React.createElement("a", {
    style: fStyles.link,
    href: "#"
  }, "Digital audits"), /*#__PURE__*/React.createElement("a", {
    style: fStyles.link,
    href: "#"
  }, "Omnichannel"), /*#__PURE__*/React.createElement("a", {
    style: fStyles.link,
    href: "#"
  }, "Analytics")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: fStyles.ch
  }, "Legal"), /*#__PURE__*/React.createElement("a", {
    style: fStyles.link,
    href: "#"
  }, "Imprint"), /*#__PURE__*/React.createElement("a", {
    style: fStyles.link,
    href: "#"
  }, "Privacy")))), /*#__PURE__*/React.createElement("div", {
    style: fStyles.bottom
  }, "\xA9 ", new Date().getFullYear(), " phamax Digital \xB7 All rights reserved"));
}
const fStyles = {
  wrap: {
    background: 'var(--phamax-ink)',
    color: '#BFC2D1',
    padding: '56px 0 20px'
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 32px',
    display: 'grid',
    gridTemplateColumns: '1.4fr 2fr',
    gap: 40
  },
  left: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14
  },
  logo: {
    height: 36,
    filter: 'invert(1) hue-rotate(180deg) saturate(0)'
  },
  tag: {
    fontFamily: 'var(--font-body)',
    fontSize: 13,
    color: '#BFC2D1',
    margin: 0,
    maxWidth: 280
  },
  cols: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 24
  },
  ch: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 12,
    color: '#fff',
    letterSpacing: '.14em',
    textTransform: 'uppercase',
    marginBottom: 10
  },
  link: {
    display: 'block',
    fontFamily: 'var(--font-body)',
    fontSize: 13.5,
    color: '#BFC2D1',
    textDecoration: 'none',
    padding: '4px 0'
  },
  bottom: {
    maxWidth: 1200,
    margin: '40px auto 0',
    padding: '16px 32px 0',
    borderTop: '1px solid var(--border-ink)',
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    color: '#6B6E7C',
    letterSpacing: '.04em'
  }
};
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Footer/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Hero/Hero.jsx
try { (() => {
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: heroStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: heroStyles.inner
  }, /*#__PURE__*/React.createElement("h1", {
    style: heroStyles.headline
  }, "Healthcare Companies Have Untapped Digital ", /*#__PURE__*/React.createElement("span", {
    style: heroStyles.accent
  }, "Potential"), ".", /*#__PURE__*/React.createElement("br", null), "Our Digital Wingmen Turn It Into ", /*#__PURE__*/React.createElement("span", {
    style: heroStyles.accent
  }, "Performance")), /*#__PURE__*/React.createElement("p", {
    style: heroStyles.sub
  }, "We uncover the hidden potential of your digital efforts and support you across all your e-streams."), /*#__PURE__*/React.createElement("button", {
    style: heroStyles.btn
  }, "How we do it \u2304")), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 1440 340",
    preserveAspectRatio: "none",
    style: heroStyles.wave
  }, /*#__PURE__*/React.createElement("path", {
    fill: "#7E1817",
    d: "M0,130 C260,70 480,260 720,190 C920,130 1100,180 1440,160 L1440,340 L0,340 Z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#E12A26",
    d: "M0,200 C240,290 460,140 720,180 C960,220 1180,300 1440,240 L1440,340 L0,340 Z"
  })));
}
const heroStyles = {
  wrap: {
    position: 'relative',
    paddingTop: 80,
    paddingBottom: 0,
    overflow: 'hidden',
    background: '#fff'
  },
  inner: {
    maxWidth: 900,
    margin: '0 auto',
    padding: '0 32px',
    textAlign: 'center'
  },
  headline: {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 44,
    lineHeight: 1.15,
    letterSpacing: '-0.015em',
    color: '#0E0F14',
    margin: '0 0 20px',
    textWrap: 'balance'
  },
  accent: {
    color: 'var(--phamax-red)'
  },
  sub: {
    fontFamily: 'var(--font-body)',
    fontSize: 17,
    color: 'var(--fg-2)',
    margin: '0 auto 28px',
    maxWidth: 640
  },
  btn: {
    background: 'var(--phamax-red)',
    color: '#fff',
    border: 'none',
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 14,
    padding: '12px 22px',
    borderRadius: 6,
    cursor: 'pointer',
    marginBottom: 40
  },
  wave: {
    display: 'block',
    width: '100%',
    height: 280
  }
};
Object.assign(__ds_scope, { Hero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Hero/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Nav/Nav.jsx
try { (() => {
function Nav() {
  const [active, setActive] = React.useState('HOME');
  const links = ['HOME', 'ACADEMY', 'ABOUT US', 'CONTACT'];
  return /*#__PURE__*/React.createElement("header", {
    style: navStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: navStyles.inner
  }, /*#__PURE__*/React.createElement("img", {
    src: window.__resources && window.__resources.logo || "../../../assets/phamax-digital-logo.svg",
    alt: "phamax Digital",
    style: navStyles.logo
  }), /*#__PURE__*/React.createElement("nav", {
    style: navStyles.links
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    onClick: e => {
      e.preventDefault();
      setActive(l);
    },
    style: {
      ...navStyles.link,
      color: active === l ? 'var(--phamax-red)' : 'var(--fg-1)'
    }
  }, l)), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: navStyles.cta
  }, "SCHEDULE A CALL"))));
}
const navStyles = {
  wrap: {
    position: 'sticky',
    top: 0,
    zIndex: 50,
    background: '#fff',
    borderBottom: '1px solid var(--border-subtle)'
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    height: 84,
    padding: '0 32px',
    display: 'flex',
    alignItems: 'center'
  },
  logo: {
    height: 40
  },
  links: {
    marginLeft: 'auto',
    display: 'flex',
    gap: 28,
    alignItems: 'center'
  },
  link: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 13,
    letterSpacing: '.12em',
    textDecoration: 'none'
  },
  cta: {
    background: 'var(--phamax-red)',
    color: '#fff',
    padding: '10px 18px',
    borderRadius: 6,
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 13,
    letterSpacing: '.08em',
    textDecoration: 'none'
  }
};
Object.assign(__ds_scope, { Nav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Nav/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Services/Services.jsx
try { (() => {
function Services() {
  const items = [{
    icon: 'git-fork',
    title: 'Digital Audits & Suggestions',
    body: 'Evaluate content types and architectures. Then suggest actions to optimize digital strategies.'
  }, {
    icon: 'clipboard-check',
    title: 'Agency Management & Selection',
    body: 'Evaluate and challenge agencies. Manage performance by setting the right KPIs.'
  }, {
    icon: 'shopping-cart',
    title: 'Online Sales Strategy',
    body: 'Support online sales projects, including the decisions about how and where to sell, going for optimal e-commerce platforms, etc.'
  }, {
    icon: 'target',
    title: 'Omnichannel Strategy',
    body: 'Recommend channel selection, target audience, messaging and more, to improve digital presence and customer engagement.'
  }, {
    icon: 'bar-chart-3',
    title: 'Analytics & Support',
    body: 'Analyze & explain how each of your tools and channels is performing and, if needed, support you in the required course corrections.'
  }, {
    icon: 'presentation',
    title: 'Project Management & Performance Measurement',
    body: 'End to end project management and reporting implementation support.'
  }];
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement("section", {
    style: svcStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: svcStyles.inner
  }, /*#__PURE__*/React.createElement("div", {
    style: svcStyles.intro
  }, /*#__PURE__*/React.createElement("h2", {
    style: svcStyles.h2
  }, "Get Help ", /*#__PURE__*/React.createElement("span", {
    style: svcStyles.accent
  }, "Where"), " You Need It"), /*#__PURE__*/React.createElement("p", {
    style: svcStyles.lead
  }, "You take care of improving the life of your patients, we take care of making your digital marketing shine")), /*#__PURE__*/React.createElement("div", {
    style: svcStyles.layout
  }, /*#__PURE__*/React.createElement("div", {
    style: svcStyles.grid
  }, items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.title,
    style: svcStyles.item
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": it.icon,
    width: "26",
    height: "26",
    style: {
      color: '#0E0F14'
    }
  }), /*#__PURE__*/React.createElement("h4", {
    style: svcStyles.h4
  }, it.title), /*#__PURE__*/React.createElement("p", {
    style: svcStyles.p
  }, it.body)))), /*#__PURE__*/React.createElement("aside", {
    style: svcStyles.aside
  }, /*#__PURE__*/React.createElement("h3", {
    style: svcStyles.asideH
  }, "We Bridge The Gap Between Potential And Performance"), /*#__PURE__*/React.createElement("button", {
    style: svcStyles.btn
  }, "Contact Us")))));
}
const svcStyles = {
  wrap: {
    background: '#F4F4F6',
    padding: '80px 0'
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 32px'
  },
  intro: {
    marginBottom: 40
  },
  h2: {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 34,
    letterSpacing: '-0.015em',
    color: '#0E0F14',
    margin: '0 0 12px'
  },
  accent: {
    color: 'var(--phamax-red)'
  },
  lead: {
    fontFamily: 'var(--font-body)',
    fontSize: 16,
    color: 'var(--fg-2)',
    margin: 0
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '1.6fr 1fr',
    gap: 32,
    alignItems: 'stretch'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '28px 40px'
  },
  item: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6
  },
  h4: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 16,
    color: '#0E0F14',
    margin: '6px 0 4px',
    lineHeight: 1.25
  },
  p: {
    fontFamily: 'var(--font-body)',
    fontSize: 13.5,
    color: 'var(--fg-2)',
    lineHeight: 1.55,
    margin: 0
  },
  aside: {
    background: 'var(--phamax-ink)',
    color: '#fff',
    padding: 36,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    gap: 20
  },
  asideH: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 22,
    color: '#fff',
    margin: 0,
    lineHeight: 1.25
  },
  btn: {
    background: 'var(--phamax-red)',
    color: '#fff',
    border: 'none',
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 14,
    padding: '12px 26px',
    borderRadius: 6,
    cursor: 'pointer'
  }
};
Object.assign(__ds_scope, { Services });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Services/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/TeamSection/TeamSection.jsx
try { (() => {
function TeamSection() {
  const team = [{
    initials: 'DD',
    name: 'David Douek',
    role: 'Founder & Chief Digital Officer',
    bio: 'David has nearly two decades of experience in marketing across various industries and specializes in business strategy, project management, product strategy & digital marketing support to B2B industries. His team is located in Switzerland and across Europe.'
  }, {
    initials: 'SM',
    name: 'Sophie Mercier',
    role: 'Senior Digital Consultant',
    bio: 'Sophie leads omnichannel engagements for European pharma clients with a focus on analytics instrumentation and content performance.'
  }, {
    initials: 'LR',
    name: 'Luca Rossi',
    role: 'Analytics Lead',
    bio: 'Luca builds reporting frameworks that turn messy campaign data into clear course-corrections for brand teams.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: teamStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: teamStyles.inner
  }, /*#__PURE__*/React.createElement("h2", {
    style: teamStyles.h2
  }, "Meet the ", /*#__PURE__*/React.createElement("span", {
    style: teamStyles.accent
  }, "Wingmen")), /*#__PURE__*/React.createElement("div", {
    style: teamStyles.grid
  }, team.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.name,
    style: teamStyles.card
  }, /*#__PURE__*/React.createElement("div", {
    style: teamStyles.avatar
  }, /*#__PURE__*/React.createElement("div", {
    style: teamStyles.brush
  }), /*#__PURE__*/React.createElement("div", {
    style: teamStyles.photo
  }, p.initials)), /*#__PURE__*/React.createElement("h4", {
    style: teamStyles.name
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: teamStyles.role
  }, p.role), /*#__PURE__*/React.createElement("p", {
    style: teamStyles.bio
  }, p.bio))))));
}
const teamStyles = {
  wrap: {
    background: '#fff',
    padding: '80px 0'
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 32px'
  },
  h2: {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 34,
    letterSpacing: '-0.015em',
    color: '#0E0F14',
    margin: '0 0 32px',
    textAlign: 'center'
  },
  accent: {
    color: 'var(--phamax-red)'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 20
  },
  card: {
    background: 'var(--phamax-ink)',
    color: '#fff',
    padding: 28,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start'
  },
  avatar: {
    position: 'relative',
    width: 108,
    height: 108,
    marginBottom: 20
  },
  brush: {
    position: 'absolute',
    inset: '-6px -14px',
    background: 'var(--phamax-red)',
    clipPath: 'polygon(6% 30%, 18% 8%, 46% 4%, 78% 14%, 96% 42%, 92% 76%, 68% 98%, 28% 96%, 4% 72%)'
  },
  photo: {
    position: 'absolute',
    inset: 0,
    borderRadius: 999,
    overflow: 'hidden',
    background: 'linear-gradient(160deg,#C9A383 0%, #8B6348 100%)',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    color: '#fff',
    fontSize: 32,
    paddingBottom: 8
  },
  name: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 18,
    color: '#fff',
    margin: 0
  },
  role: {
    fontFamily: 'var(--font-body)',
    fontSize: 13,
    color: '#BFC2D1',
    margin: '4px 0 14px'
  },
  bio: {
    fontFamily: 'var(--font-body)',
    fontSize: 13,
    color: '#BFC2D1',
    lineHeight: 1.55,
    margin: 0
  }
};
Object.assign(__ds_scope, { TeamSection });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/TeamSection/TeamSection.jsx", error: String((e && e.message) || e) }); }

__ds_ns.ContactSection = __ds_scope.ContactSection;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.Hero = __ds_scope.Hero;

__ds_ns.Nav = __ds_scope.Nav;

__ds_ns.Services = __ds_scope.Services;

__ds_ns.TeamSection = __ds_scope.TeamSection;

})();
