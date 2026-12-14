import Effects from "./Effects";

export default function Home() {
  return (
    <>
<div id="glow" aria-hidden="true"></div>
<div id="bot" aria-hidden="true"><div className="bot-in"><svg viewBox="0 0 120 150" width="76" height="95">
<defs>
<radialGradient id="rbW" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#ffffff"/><stop offset=".6" stopColor="#eef0fb"/><stop offset="1" stopColor="#c9cfea"/></radialGradient>
<radialGradient id="rbV" cx="35%" cy="25%" r="85%"><stop offset="0" stopColor="#2b2f55"/><stop offset=".5" stopColor="#0c0d1c"/><stop offset="1" stopColor="#05050c"/></radialGradient>
<linearGradient id="rbE" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5fb4ff"/><stop offset="1" stopColor="#b08cff"/></linearGradient>
<filter id="rbG" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<ellipse className="bot-sh" cx="60" cy="145" rx="24" ry="4" fill="rgba(0,0,0,.35)"/>
<g className="bot-body">
<rect x="38" y="110" width="19" height="28" rx="9" fill="url(#rbW)"/><rect x="63" y="110" width="19" height="28" rx="9" fill="url(#rbW)"/>
<rect x="42" y="130" width="11" height="3.5" rx="1.75" fill="url(#rbE)" filter="url(#rbG)"/><rect x="67" y="130" width="11" height="3.5" rx="1.75" fill="url(#rbE)" filter="url(#rbG)"/>
<ellipse cx="30" cy="96" rx="9" ry="16" transform="rotate(12 30 96)" fill="url(#rbW)"/>
<path d="M36 80 Q36 70 60 70 Q84 70 84 80 L86 110 Q86 121 60 121 Q34 121 34 110Z" fill="url(#rbW)"/>
<g className="bot-arm"><path d="M83 84 Q97 80 101 63" fill="none" stroke="#e6e9f6" strokeWidth="12" strokeLinecap="round"/><circle cx="101" cy="61" r="4" fill="none" stroke="url(#rbE)" strokeWidth="2" filter="url(#rbG)"/></g>
<ellipse cx="60" cy="71" rx="12" ry="3.2" fill="none" stroke="url(#rbE)" strokeWidth="2.4" filter="url(#rbG)"/>
<g className="bot-head">
<ellipse cx="60" cy="40" rx="41" ry="35" fill="url(#rbW)"/>
<ellipse cx="21" cy="44" rx="5.5" ry="9" fill="#dfe3f5"/><ellipse cx="21" cy="44" rx="3.4" ry="6.6" fill="none" stroke="url(#rbE)" strokeWidth="2" filter="url(#rbG)"/>
<ellipse cx="62" cy="38" rx="32" ry="24" transform="rotate(8 62 38)" fill="url(#rbV)"/>
<path d="M42 26 Q58 17 76 22" stroke="rgba(255,255,255,.35)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
<g className="bot-eyes"><g className="bot-blink"><path d="M46 41 Q52 32 58 41" fill="none" stroke="url(#rbE)" strokeWidth="3.4" strokeLinecap="round" filter="url(#rbG)"/><path d="M67 41 Q73 32 79 41" fill="none" stroke="url(#rbE)" strokeWidth="3.4" strokeLinecap="round" filter="url(#rbG)"/></g></g>
</g>
</g>
</svg></div></div>
<nav>
  <a className="logo" href="#top">Mahnoor Nadeem</a>
  <ul><li><a href="#about">About</a></li><li><a href="#work">Experience</a></li><li><a href="#projects">Projects</a></li><li><a href="#skills">Skills</a></li><li><a href="#contact">Contact</a></li></ul>
  <button id="theme" type="button" aria-label="Switch theme">Theme</button>
</nav>
<main id="top">
<canvas id="net" aria-hidden="true"></canvas>
<header className="hero wrap"><div className="hl">
  <h1 aria-label="Mahnoor Nadeem"><span className="row" id="n1">Mahnoor</span><span className="row" id="n2">Nadeem</span></h1><span className="uline"></span>
  <p className="role"><b id="rw">Software Engineer</b></p><p className="sub">Building <em>Windows applications</em>, <em>web applications</em> and the back-end systems that connect them, from retail integrations to customer-facing platforms.</p>
  <div className="cta"><a className="btn fill mag" href="#projects">See my projects</a><a className="btn mag" href="mailto:syedamahnoorr.nadeem@gmail.com">Email me</a></div>
  </div><div className="hv" aria-hidden="true"><div className="orb"></div><div className="term" id="term"><div className="bar"><i></i><i></i><i></i><span>SyncService.cs</span></div><pre id="code"></pre></div></div><div className="loc"><i></i>Lahore, Pakistan</div>
</header>
<div className="marq" aria-hidden="true"><div id="mq"></div></div>

<section id="about"><div className="wrap">
  <h2 className="rv">Built for production, not just demos.</h2>
  <div className="about">
    <div className="rv">
      <p>I’m a software developer with 15+ delivered projects across C#, ASP.NET MVC, Windows Services, React, Angular and Node.js. I’m comfortable owning a feature from requirements to deployment on IIS, Docker or AWS.</p>
      <p>I like clear requirements, tidy APIs and code that survives handover. I also write the documentation and talk to the client, so nothing gets lost in translation.</p>
    </div>
    <div className="stats rv">
      <div className="stat"><b>15+</b><span>client projects delivered</span></div>
      <div className="stat"><b>2</b><span>years in professional roles</span></div>
      <div className="stat"><b>2</b><span>stacks: .NET and MERN</span></div>
    </div>
  </div>
</div></section>

<section id="work"><div className="wrap">
  <h2 className="rv">Experience</h2>
  <div className="tl" id="tl"><div className="fillline" id="fl"></div>
    <div className="job rv"><h3>Software Engineer, TAAR Consultant</h3><div className="meta">June 2025 to present · Lahore</div>
      <ul><li>Delivered 15+ client projects: web apps, Windows desktop apps and Windows Services in C#, ASP.NET Core and ASP.NET MVC.</li>
      <li>Built REST integrations linking Retail Pro Prism, Retail Pro Omni, Shopify, ERP systems and POS machines.</li>
      <li>Automated inventory, price-level markdowns, promotions and loyalty workflows with SQL, Oracle SQL and MongoDB.</li>
      <li>Handled requirements, documentation, testing, deployments (IIS, Docker) and client communication.</li></ul></div>
    <div className="job rv"><h3>MERN Stack Developer, Heapware Technologies</h3><div className="meta">March 2024 to May 2025 · Lahore</div>
      <ul><li>Built responsive web apps with React.js, Node.js and Express.js from client specifications.</li>
      <li>Created REST APIs connecting frontends to MongoDB.</li>
      <li>Took part in code reviews, debugging and API testing to improve reliability.</li></ul></div>
    
  </div>
</div></section>

<section id="projects"><div className="wrap"><h2 className="rv">What I’ve built</h2><p className="lead rv">Integrations, desktop tools and web apps for retail and e-commerce teams.</p><div className="pgrid"><article className="pc rv wide"><div className="pv"><svg className="art" viewBox="0 0 320 190"><g className="flow" fill="none" stroke="#c0c0c0" strokeWidth="1.5"><path d="M160 95L60 45"/><path d="M160 95L260 45"/><path d="M160 95L60 145"/><path d="M160 95L260 145"/></g><circle className="pulse" cx="160" cy="95" r="26" fill="none" stroke="#eadfcf"/><circle cx="160" cy="95" r="26" fill="#eadfcf"/><text x="160" y="99" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6b0f1d">SYNC</text><g fontSize="11" fill="#eadfcf" textAnchor="middle"><rect x="20" y="28" width="80" height="32" rx="9" fill="#2a050b" stroke="#eadfcf"/><text x="60" y="48">Prism</text><rect x="220" y="28" width="80" height="32" rx="9" fill="#2a050b" stroke="#eadfcf"/><text x="260" y="48">Shopify</text><rect x="20" y="130" width="80" height="32" rx="9" fill="#2a050b" stroke="#eadfcf"/><text x="60" y="150">Omni</text><rect x="220" y="130" width="80" height="32" rx="9" fill="#2a050b" stroke="#eadfcf"/><text x="260" y="150">NetSuite</text></g><g fill="#eadfcf"><circle r="3.5"><animateMotion dur="2s" repeatCount="indefinite" path="M60 45L160 95"/></circle><circle r="3.5"><animateMotion dur="2s" begin="-.5s" repeatCount="indefinite" path="M160 95L260 45"/></circle><circle r="3.5"><animateMotion dur="2s" begin="-1s" repeatCount="indefinite" path="M160 95L60 145"/></circle><circle r="3.5"><animateMotion dur="2s" begin="-1.5s" repeatCount="indefinite" path="M260 145L160 95"/></circle></g></svg><span className="ico"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13-6l3 3M20 12a8 8 0 0 1-13 6l-3-3M20 4v5h-5M4 20v-5h5"/></svg></span></div><div className="pb"><h3>Retail Pro Prism Integration Suite</h3><p>Connects Retail Pro Prism, the point-of-sale and inventory system stores run on, with Shopify, NetSuite and Retail Pro Omni. Stock, prices and orders stay consistent on every platform.</p><div className="chips"><span>C#</span><span>ASP.NET Core</span><span>REST APIs</span><span>SQL</span><span>MongoDB</span></div></div></article><article className="pc rv "><div className="pv"><svg className="art" viewBox="0 0 320 190"><g transform="rotate(-90 100 95)"><circle cx="100" cy="95" r="40" fill="none" stroke="rgba(234,223,207,.2)" strokeWidth="8"/><circle className="prog" cx="100" cy="95" r="40" fill="none" stroke="#eadfcf" strokeWidth="8" strokeLinecap="round"/></g><text x="100" y="95" textAnchor="middle" fontSize="20" fontWeight="700" fill="#eadfcf">1,240</text><text x="100" y="112" textAnchor="middle" fontSize="10" fill="#c0c0c0">points</text><g className="otp"><rect x="170" y="60" width="120" height="70" rx="12" fill="#2a050b" stroke="#eadfcf"/><text x="230" y="84" textAnchor="middle" fontSize="10" fill="#c0c0c0">WhatsApp OTP</text><text x="230" y="108" textAnchor="middle" fontSize="18" letterSpacing="4" fill="#eadfcf">4 8 2 1</text><circle cx="290" cy="60" r="11" fill="#eadfcf"/><path d="M284 60l4 4 8-8" stroke="#6b0f1d" strokeWidth="2" fill="none"/></g></svg><span className="ico"><svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg></span></div><div className="pb"><h3>Customer Loyalty Program</h3><p>Turns POS purchases into loyalty points, tracks balances and expires old points. WhatsApp OTP checks and email alerts protect customer accounts.</p><div className="chips"><span>C#</span><span>ASP.NET</span><span>JavaScript</span><span>REST APIs</span></div></div></article><article className="pc rv "><div className="pv"><svg className="art" viewBox="0 0 320 190"><g fill="rgba(234,223,207,.18)"><g className="rw" style={{animationDelay:"0.0s"}}><rect x="40" y="30" width="70" height="18" rx="4"/><rect x="118" y="30" width="80" height="18" rx="4"/><rect x="206" y="30" width="60" height="18" rx="4"/></g><g className="rw" style={{animationDelay:"0.7s"}}><rect x="40" y="60" width="70" height="18" rx="4"/><rect x="118" y="60" width="80" height="18" rx="4"/><rect x="206" y="60" width="60" height="18" rx="4"/></g><g className="rw" style={{animationDelay:"1.4s"}}><rect x="40" y="90" width="70" height="18" rx="4"/><rect x="118" y="90" width="80" height="18" rx="4"/><rect x="206" y="90" width="60" height="18" rx="4"/></g><g className="rw" style={{animationDelay:"2.0999999999999996s"}}><rect x="40" y="120" width="70" height="18" rx="4"/><rect x="118" y="120" width="80" height="18" rx="4"/><rect x="206" y="120" width="60" height="18" rx="4"/></g></g><g className="tagp"><rect x="232" y="14" width="62" height="26" rx="13" fill="#eadfcf"/><text x="263" y="31" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6b0f1d">-30%</text></g></svg><span className="ico"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/></svg></span></div><div className="pb"><h3>Markdown and Promotion Manager</h3><p>A Windows app for importing prices from Excel, applying markdowns and promotions, and exporting the result, with sign-in and automated inventory processing.</p><div className="chips"><span>C#</span><span>Windows Forms</span><span>Entity Framework</span></div></div></article><article className="pc rv "><div className="pv"><svg className="art" viewBox="0 0 320 190"><g fill="#eadfcf"><rect className="it" x="130" y="30" width="26" height="26" rx="5"/><rect className="it" style={{animationDelay:".8s"}} x="165" y="30" width="26" height="26" rx="5"/><rect className="it" style={{animationDelay:"1.6s"}} x="200" y="30" width="26" height="26" rx="5"/></g><path d="M96 70h28l20 64h96l16-50H132" fill="none" stroke="#eadfcf" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><circle cx="156" cy="152" r="8" fill="#eadfcf"/><circle cx="232" cy="152" r="8" fill="#eadfcf"/></svg><span className="ico"><svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11L21 7H6"/></svg></span></div><div className="pb"><h3>E-Commerce Web App</h3><p>A responsive storefront with product browsing, a shopping cart and a complete checkout flow.</p><div className="chips"><span>React.js</span><span>JavaScript</span><span>HTML and CSS</span><span>REST APIs</span></div></div></article><article className="pc rv "><div className="pv"><svg className="art" viewBox="0 0 320 190"><path className="ecg" d="M10 100H100L112 100L122 58L138 144L152 78L162 100H310" fill="none" stroke="#eadfcf" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><g><rect x="24" y="24" width="86" height="28" rx="14" fill="rgba(234,223,207,.15)" stroke="#eadfcf"/><text x="67" y="43" textAnchor="middle" fontSize="12" fill="#eadfcf">BMI 22.4</text></g><g><rect x="214" y="136" width="84" height="28" rx="14" fill="rgba(234,223,207,.15)" stroke="#eadfcf"/><text x="256" y="155" textAnchor="middle" fontSize="12" fill="#eadfcf">2,100 kcal</text></g></svg><span className="ico"><svg viewBox="0 0 24 24"><path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/></svg></span></div><div className="pb"><h3>Fitness and Health Platform</h3><p>Calculates BMI and calorie intake, then suggests exercise, meal and fitness plans. Connected to backend APIs and an Android app.</p><div className="chips"><span>React.js</span><span>Bootstrap</span><span>CSS</span><span>Android</span></div></div></article></div></div></section>

<section id="education"><div className="wrap"><h2 className="rv">Education and certifications</h2><div className="edu rv"><div><h3>Bachelor of Information Technology</h3><p>University of the Punjab, Lahore</p><span>Oct 2020 to Oct 2024</span></div><div><h3>Project Management Certification</h3><p>Saylor University (US)</p><span>52 hours</span></div><div><h3>Full Stack Web Development (MERN)</h3><p>Arfa Tower, Lahore</p><span>Feb 2024 to Oct 2024</span></div></div></div></section>

<section id="skills"><div className="wrap">
  <h2 className="rv">Toolbox</h2>
  <div className="skills rv">
    <div className="sk"><h3>.NET and back end</h3><div className="chips"><span>C#</span><span>ASP.NET Core</span><span>MVC</span><span>Entity Framework</span><span>LINQ</span><span>Windows Services</span><span>Quartz.NET</span><span>REST APIs</span></div></div>
    <div className="sk"><h3>Front end</h3><div className="chips"><span>React.js</span><span>Angular</span><span>TypeScript</span><span>JavaScript</span><span>Node.js</span><span>Express.js</span><span>Tailwind CSS</span></div></div>
    <div className="sk"><h3>Data</h3><div className="chips"><span>SQL</span><span>PostgreSQL</span><span>Oracle SQL</span><span>MongoDB</span></div></div>
    <div className="sk"><h3>Deploy and quality</h3><div className="chips"><span>IIS</span><span>Docker</span><span>AWS</span><span>CI/CD</span><span>Postman</span><span>Unit testing</span><span>Code review</span></div></div>
    <div className="sk"><h3>Integrations</h3><div className="chips"><span>Retail Pro Prism</span><span>Retail Pro Omni</span><span>Shopify</span><span>NetSuite</span><span>POS and ERP</span></div></div>
    <div className="sk"><h3>Working style</h3><div className="chips"><span>Git</span><span>Visual Studio</span><span>ClickUp</span><span>Claude</span><span>Cursor</span><span>Client communication</span><span>Requirements</span></div></div>
  </div>
</div></section>

<section id="contact" className="contact"><div className="wrap">
  <p className="rv">Have a system to connect or a product to build?</p>
  <h2 className="rv"><a href="mailto:syedamahnoorr.nadeem@gmail.com">Let’s talk.</a></h2>
  <div className="cta rv"><a className="btn fill mag" href="mailto:syedamahnoorr.nadeem@gmail.com">syedamahnoorr.nadeem@gmail.com</a><a className="btn mag" href="https://linkedin.com/in/mahnoor-nadeem-409b60387" target="_blank" rel="noopener">LinkedIn</a><a className="btn mag" href="tel:+923281853303">+92 328 1853303</a></div>
</div></section>
</main>
<footer><div className="wrap"><span>© 2026 Mahnoor Nadeem</span><span>Lahore, Pakistan</span></div></footer>
      <Effects />
    </>
  );
}
