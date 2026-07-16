/* ================================================================
   COMPONENT-BASED STRUCTURE
   Same pattern as before: each section is a small function
   returning markup for one reusable piece, composed once at
   the bottom of the file.
   ================================================================ */

const icon = (paths, size = 22) => `
  <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;

const ICONS = {
  ml: icon(`<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M7.8 7.3L10.5 16M16.2 7.3L13.5 16M8.2 6h7.6"/>`),
  genai: icon(`<path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/>`),
  web: icon(`<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/>`),
  data: icon(`<path d="M4 19V10M10 19V5M16 19v-8M22 19H2"/>`),
  cloud: icon(`<path d="M7 18a4.5 4.5 0 0 1-1-8.9A5.5 5.5 0 0 1 16.8 8 4 4 0 0 1 17 16H7"/>`),
  cyber: icon(`<path d="M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z"/><path d="M9.5 12l1.8 1.8 3.2-3.6"/>`),
  training: icon(`<path d="M12 4L2 8l10 4 10-4-10-4z"/><path d="M6 10v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>`),
  internship: icon(`<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>`),
  consultancy: icon(`<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 4.5a3 3 0 0 1 0 6M20 20c0-2.6-1.7-4.6-4-5.3"/>`),
  check: icon(`<path d="M5 12l4 4 10-10"/>`, 18),
  mail: icon(`<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>`, 18),
  pin: icon(`<path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.3"/>`, 18),
  globe: icon(`<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/>`, 18),
  mark: `<svg class="mark" viewBox="0 0 30 30" fill="none">
    <circle cx="15" cy="6" r="2.4" fill="#29C7B8"/>
    <circle cx="6" cy="14" r="2.4" fill="#29C7B8"/>
    <circle cx="24" cy="14" r="2.4" fill="#29C7B8"/>
    <circle cx="10" cy="24" r="2.4" fill="#29C7B8"/>
    <circle cx="20" cy="24" r="2.4" fill="#29C7B8"/>
    <path d="M15 6L6 14M15 6L24 14M6 14L10 24M24 14L20 24M10 24L20 24M6 14L24 14" stroke="#29C7B8" stroke-width="1.1" opacity="0.55"/>
  </svg>`
};

function Navbar(){
  const links = ["Tracks","Programs","Consultancy","Contact"];
  return `
  <header class="nav">
    <div class="wrap nav-row">
      <a href="#top" class="brand">${ICONS.mark}NeuroFive Solutions</a>
      <nav class="nav-links">
        ${links.map(l => `<a href="#${l.toLowerCase()}">${l}</a>`).join('')}
      </nav>
      <a href="#apply" class="btn btn-ghost nav-cta">Apply now</a>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">
        ${icon(`<path d="M4 7h16M4 12h16M4 17h16"/>`, 22)}
      </button>
    </div>
    <div class="mobile-panel" id="mobilePanel">
      ${links.map(l => `<a href="#${l.toLowerCase()}">${l}</a>`).join('')}
      <a href="#apply" class="btn btn-primary">Apply now</a>
    </div>
  </header>`;
}

function GraphViz(){
  // Signature element: NeuroFive's own mark, scaled up — a hub
  // wired to the six tracks it trains people in.
  const tracks = [
    ['ML', -90], ['GenAI', -30], ['Web', 30], ['Data', 90], ['Cloud', 150], ['Cyber', 210]
  ];
  const cx=150, cy=150, rHub=0, rNode=110;
  const nodes = tracks.map(([label,deg],i)=>{
    const rad = deg * Math.PI/180;
    const x = cx + Math.cos(rad)*rNode;
    const y = cy + Math.sin(rad)*rNode;
    const delay = (i*0.3).toFixed(1);
    return {x:x.toFixed(1), y:y.toFixed(1), label};
  });
  const lines = nodes.map(n => `<line x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>`).join('');
  const dots = nodes.map((n,i) => `
    <circle class="node-pulse" style="animation-delay:${(i*0.35).toFixed(2)}s" cx="${n.x}" cy="${n.y}" r="7" fill="#29C7B8"/>
    <text x="${n.x}" y="${(parseFloat(n.y)+22).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" fill="rgba(255,255,255,0.65)">${n.label}</text>`).join('');
  return `
  <div class="graph-viz">
    <svg viewBox="0 0 300 300">
      <circle cx="150" cy="150" r="110" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
      ${lines}
      ${dots}
      <circle cx="150" cy="150" r="11" fill="#F2A73B"/>
      <circle cx="150" cy="150" r="11" fill="none" stroke="#0F1330" stroke-width="1.5"/>
    </svg>
  </div>`;
}

function Hero(){
  return `
  <section class="hero on-dark" id="top">
    <div class="wrap hero-grid">
      <div class="hero-copy reveal">
        <span class="eyebrow">Training · Internships · Consultancy</span>
        <h1>Real Projects. Real Mentors. Real Careers.</h1>
        <p class="lede">NeuroFive Solutions turns freshers and final-year students into industry-ready tech professionals — through hands-on tracks in Machine Learning, Generative AI, Web Development, Data Science, Cloud, and Cybersecurity.</p>
        <div class="hero-actions">
          <a href="#apply" class="btn btn-primary">Explore the tracks</a>
          <a href="#consultancy" class="btn btn-ghost">${icon(`<path d="M9 21H4a1 1 0 0 1-1-1v-5a9 9 0 0 1 18 0v5a1 1 0 0 1-1 1h-5"/><path d="M9 17h6"/>`,18)} For businesses</a>
        </div>
        <div class="facts-strip">
          <div><div class="fact-value">2026</div><div class="fact-label">Founded</div></div>
          <div><div class="fact-value">11–50</div><div class="fact-label">Team members</div></div>
          <div><div class="fact-value">Mandi Bahauddin, PB</div><div class="fact-label">Headquarters</div></div>
        </div>
      </div>
      <div class="reveal">${GraphViz()}</div>
    </div>
  </section>`;
}

function FactsBar(){
  const facts = [
    ['IT Training & Support','Industry'],
    ['6','Specialty tracks'],
    ['Freshers & final-year','Who we mentor'],
    ['team@neurofivesolutions.com','Talk to us']
  ];
  return `
  <section class="facts-bar">
    <div class="wrap facts-row">
      ${facts.map(([v,l]) => `<div><div class="val">${v}</div><div class="lbl">${l}</div></div>`).join('')}
    </div>
  </section>`;
}

function OfferCard({iconKey,title,desc}){
  return `
  <div class="offer-card reveal">
    <div class="offer-icon">${ICONS[iconKey]}</div>
    <h3>${title}</h3>
    <p>${desc}</p>
  </div>`;
}

function Offerings(){
  const items = [
    {iconKey:'training', title:'Industry-focused training', desc:'Curriculum built around what hiring managers actually test for in interviews, not just what\'s easy to teach.'},
    {iconKey:'internship', title:'Real-world internships', desc:'Ship work that goes into a portfolio, not a drawer — supervised by mentors who\'ve shipped it themselves.'},
    {iconKey:'consultancy', title:'Tech consultancy for businesses', desc:'Need extra hands or a second opinion on a build? Our trained talent plugs straight into your team.'}
  ];
  return `
  <section class="section" id="programs">
    <div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">What we offer</span>
        <h2>Three ways we close the gap between a degree and a job offer.</h2>
      </div>
      <div class="offer-grid">${items.map(OfferCard).join('')}</div>
    </div>
  </section>`;
}

function TrackCard({iconKey,title,desc}){
  return `
  <div class="track-card reveal">
    <div class="track-icon">${ICONS[iconKey]}</div>
    <div><h3>${title}</h3><p>${desc}</p></div>
  </div>`;
}

function Tracks(){
  const items = [
    {iconKey:'ml', title:'Machine Learning', desc:'From classification problems to production-ready pipelines mentors actually review.'},
    {iconKey:'genai', title:'Generative AI', desc:'Prompt design, LLM workflows, and RAG pipelines for the features companies are hiring for.'},
    {iconKey:'web', title:'Web & App Development', desc:'Ship responsive, production-grade interfaces on the stack teams use to hire juniors.'},
    {iconKey:'data', title:'Data Science', desc:'Turn raw datasets into decisions that hold up in a real stakeholder meeting.'},
    {iconKey:'cloud', title:'Cloud Computing', desc:'Provisioning, CI/CD, and cost-aware architecture — the way infrastructure teams actually work.'},
    {iconKey:'cyber', title:'Cybersecurity', desc:'Think like an attacker before you defend like one — vulnerability assessment to secure-by-design.'}
  ];
  return `
  <section class="section on-dark" id="tracks">
    <div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">Our tracks</span>
        <h2>Six tracks. One goal: making you the hire, not the applicant.</h2>
        <p class="lede">Pick one track or move between them — every path is built and mentored by people working in the field today.</p>
      </div>
      <div class="track-grid">${items.map(TrackCard).join('')}</div>
    </div>
  </section>`;
}

function LayerCard({tag,title,desc}){
  return `
  <div class="layer-card reveal">
    <span class="layer-tag">${tag}</span>
    <h3>${title}</h3>
    <p>${desc}</p>
  </div>`;
}

function Journey(){
  const layers = [
    {tag:'Input layer', title:'You bring the ambition', desc:'Join as a fresh graduate or final-year student — no industry experience required, just the will to build.'},
    {tag:'Hidden layer', title:'We bring the mentors', desc:'Work through real projects with mentors who review your code the way a senior engineer would.'},
    {tag:'Output layer', title:'You bring home the offer', desc:'Leave with a portfolio, a mentor reference, and — where it fits — a direct line to our internship and consultancy partners.'}
  ];
  return `
  <section class="section">
    <div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">How it works</span>
        <h2>Think of it as your own training network — with three layers.</h2>
      </div>
      <div class="layer-list">${layers.map(LayerCard).join('')}</div>
    </div>
  </section>`;
}

function Testimonial(){
  return `
  <section class="section" style="padding-top:0;">
    <div class="wrap">
      <div class="quote-card reveal">
        <span class="quote-mark">&ldquo;</span>
        <div>
          <p class="quote-text">I came in with a CGPA and a GitHub nobody had looked at. I left with a mentor-reviewed portfolio and my first internship offer, in the same track I trained in.</p>
          <div class="quote-attrib">
            <div class="quote-avatar">HK</div>
            <div>
              <div class="quote-name">Hamza Khalid</div>
              <div class="quote-role">Web Development Track, now a Junior Full-Stack Developer</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function DualCta(){
  return `
  <section class="dual-cta" id="consultancy">
    <div class="wrap dual-grid">
      <div class="dual-panel reveal">
        <h3>Students &amp; fresh graduates</h3>
        <p>Apply to a track, get matched with a mentor, and start shipping real projects within your first week.</p>
        <a href="#apply" class="btn btn-primary" style="align-self:flex-start;">Apply to a track</a>
      </div>
      <div class="dual-panel reveal">
        <h3>Businesses &amp; teams</h3>
        <p>Bring us a build that needs extra hands, or a codebase that needs a second opinion. Our tracks feed a trained talent pool ready to plug in.</p>
        <a href="mailto:team@neurofivesolutions.com" class="btn btn-ghost" style="align-self:flex-start;">Talk to consultancy</a>
      </div>
    </div>
  </section>`;
}

function Footer(){
  const cols = [
    { title:'Tracks', links:['Machine Learning','Generative AI','Web & App Development','Data Science','Cloud Computing','Cybersecurity'] },
    { title:'Programs', links:['Training','Internships','Consultancy','Apply now'] },
    { title:'Company', links:['About us','Mentors','Contact'] }
  ];
  const footerLinkHref = (label) => {
    if (label === 'Contact') return '#contact';
    if (label === 'Apply now') return '#apply';
    return '#tracks';
  };
  return `
  <footer id="contact">
    <div class="wrap" id="apply">
      <div class="footer-top">
        <div>
          <div class="footer-brand">${ICONS.mark}NeuroFive Solutions</div>
          <p style="max-width:34ch; font-size:0.9rem;">We turn freshers and students into industry-ready tech professionals — real projects, real mentors, real careers.</p>
          <div class="contact-line">${ICONS.mail}<a href="mailto:team@neurofivesolutions.com">team@neurofivesolutions.com</a></div>
          <div class="contact-line">${ICONS.globe}<a href="https://neurofivesolutions.com">neurofivesolutions.com</a></div>
          <div class="contact-line">${ICONS.pin}<span>Mandi Bahauddin, Punjab</span></div>
        </div>
        ${cols.map(c => `
          <div class="footer-col">
            <h4>${c.title}</h4>
            <ul>${c.links.map(l=>`<li><a href="${footerLinkHref(l)}">${l}</a></li>`).join('')}</ul>
          </div>`).join('')}
      </div>
      <div class="footer-bottom">
        <span>&copy; ${new Date().getFullYear()} NeuroFive Solutions. All rights reserved.</span>
        <div class="socials">
          <a href="#" aria-label="LinkedIn">${icon(`<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7M7 7v.01M12 17v-4.5a2.5 2.5 0 0 1 5 0V17"/>`,18)}</a>
          <a href="#" aria-label="Instagram">${icon(`<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>`,18)}</a>
          <a href="mailto:team@neurofivesolutions.com" aria-label="Email">${ICONS.mail}</a>
        </div>
      </div>
    </div>
  </footer>`;
}

/* ---------------- ASSEMBLE PAGE ---------------- */
document.getElementById('app').innerHTML = [
  Navbar(), Hero(), FactsBar(), Offerings(), Tracks(), Journey(), Testimonial(), DualCta(), Footer()
].join('');

/* ---------------- BEHAVIOUR ---------------- */
const navToggle = document.getElementById('navToggle');
const mobilePanel = document.getElementById('mobilePanel');
navToggle.addEventListener('click', () => {
  const open = mobilePanel.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
mobilePanel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobilePanel.classList.remove('open');
  navToggle.setAttribute('aria-expanded','false');
}));

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion && 'IntersectionObserver' in window){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold:0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}