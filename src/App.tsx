import { useEffect, useMemo, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Sun, Moon,
  Linkedin, Mail, CheckCircle2, Layers3, Workflow, Network, ShieldCheck,
  Sparkles, ExternalLink
} from "lucide-react";
import { profile, metrics, capabilities, services, projects, certifications, testimonials } from "./content";

const fade = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: .55 } } };

function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("portfolio-theme");
    return saved === "light" ? "light" : "dark";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "Architecture & advisory", message: "", website: "" });
  const [sending, setSending] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const categories = ["All", ...Array.from(new Set(projects.map(p => p.category)))];
  const visibleProjects = useMemo(() => filter === "All" ? projects : projects.filter(p => p.category === filter), [filter]);

  const closeMenu = () => setMenuOpen(false);
  async function submitContact(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true); setFormMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to send your enquiry.");
      setFormMessage("Thanks — your enquiry has been sent. I'll be in touch.");
      setForm({ name: "", email: "", company: "", service: "Architecture & advisory", message: "", website: "" });
    } catch (err) {
      setFormMessage(err instanceof Error ? err.message : "Something went wrong. Please email me directly.");
    } finally { setSending(false); }
  }

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">YN</span><span><b>{profile.name}</b><small>TECHNOLOGY ARCHITECT</small></span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {["Expertise", "Services", "Work", "Credentials", "About"].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
      <div className="top-actions">
        <button className="icon-button theme-toggle" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}</button>
        <button className="icon-button mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="show" variants={fade}>
            <div className="eyebrow"><span className="status-dot"/>{profile.availability}</div>
            <p className="hero-kicker">SERVICENow · SALESFORCE · ENTERPRISE ENGINEERING</p>
            <h1>{profile.headline.split(". ")[0]}.<br/><span>{profile.headline.split(". ")[1]}</span></h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-buttons">
              <a className="button button-primary" href="#contact">Discuss a project <ArrowUpRight size={17}/></a>
              <a className="button button-quiet" href="#work">Explore selected work <ArrowDown size={16}/></a>
            </div>
            <div className="social-row">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ExternalLink size={12}/></a>
              <a href={`mailto:${profile.email}`}><Mail size={16}/> Email</a>
            </div>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
          <div className="visual-grid"/>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="core-card">
            <div className="core-top"><span className="core-icon"><Layers3 size={20}/></span><span className="live-label">SYSTEMS THINKING <i/></span></div>
            <div className="core-title">Enterprise<br/><strong>Architecture</strong></div>
            <p>Connect platforms.<br/>Simplify complexity.</p>
            <div className="core-foot"><span>DESIGN</span><span>INTEGRATE</span><span>OPTIMIZE</span></div>
          </div>
          <div className="float-card float-top"><Network size={16}/><span>Connected ecosystems</span><b>↗</b></div>
          <div className="float-card float-bottom"><ShieldCheck size={16}/><span>Secure by design</span><b>✓</b></div>
          <div className="visual-caption">ARCHITECTURE · ENGINEERING · OUTCOMES</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="metrics-strip"><div className="section-wrap metrics-grid">{metrics.map(m => <div className="metric" key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div></section>

      <section className="section-wrap section-block" id="about">
        <div className="section-heading"><div><p className="eyebrow">01 / THE APPROACH</p><h2>Technical depth.<br/><span>Architectural perspective.</span></h2></div><p className="section-aside">I work across the full solution lifecycle — from understanding business problems and shaping architecture to building, integrating and supporting production-ready capabilities.</p></div>
        <div className="approach-grid">
          <div className="approach-card large"><div className="card-icon"><Sparkles/></div><p className="card-label">HOW I THINK</p><h3>Make complexity<br/>work beautifully.</h3><p>Good architecture is more than a diagram. It is a set of clear decisions that make platforms secure, scalable, maintainable and useful to the people who depend on them.</p></div>
          <div className="approach-card"><div className="card-icon"><Workflow/></div><p className="card-label">DELIVERY MINDSET</p><h3>From strategy<br/>to implementation.</h3><p>Practical engineering grounded in design principles, operational realities and measurable outcomes.</p></div>
          <div className="approach-card"><div className="card-icon"><ShieldCheck/></div><p className="card-label">ENGINEERING PRINCIPLES</p><h3>Secure. Observable.<br/>Supportable.</h3><p>Thoughtful integrations, clean code, governance and resilient operations are part of the design — not afterthoughts.</p></div>
        </div>
      </section>

      <section className="section-wrap section-block" id="expertise">
        <div className="section-heading"><div><p className="eyebrow">02 / CAPABILITY MAP</p><h2>Where I create<br/><span>technical leverage.</span></h2></div><p className="section-aside">A cross-platform capability set focused on enterprise workflow, integration and platform engineering.</p></div>
        <div className="capability-grid">{capabilities.map((c, i) => <motion.div className="capability-card" key={c.group} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <div className="cap-number">0{i+1}</div><h3>{c.group}</h3><div className="tag-list">{c.items.map(x => <span key={x}>{x}</span>)}</div>
        </motion.div>)}</div>
      </section>

      <section className="services-band" id="services"><div className="section-wrap section-block">
        <div className="section-heading"><div><p className="eyebrow">03 / CONSULTING SERVICES</p><h2>Expertise that moves<br/><span>the business forward.</span></h2></div><p className="section-aside">Flexible support for organizations that need architectural clarity, specialist engineering or an experienced delivery partner.</p></div>
        <div className="services-list">{services.map(s => <div className="service-row" key={s.number}><span className="service-num">{s.number}</span><div className="service-main"><h3>{s.title}</h3><p>{s.desc}</p><div className="service-tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div></div><a href="#contact" aria-label={`Enquire about ${s.title}`}><ArrowUpRight/></a></div>)}</div>
      </div></section>

      <section className="section-wrap section-block" id="work">
        <div className="section-heading"><div><p className="eyebrow">04 / SELECTED WORK</p><h2>Solving the hard<br/><span>enterprise problems.</span></h2></div><p className="section-aside">A selection of solution themes and engineering approaches. Detailed case studies will be added as client-safe material is approved.</p></div>
        <div className="filter-row">{categories.map(c => <button className={filter === c ? "filter active" : "filter"} key={c} onClick={() => setFilter(c)}>{c}</button>)}</div>
        <div className="project-grid">{visibleProjects.map((p, i) => <motion.button layout className="project-card" key={p.id} onClick={() => setActiveProject(p.id)} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i*.08 }}>
          <div className="project-visual"><div className="project-orbit"/><span>{p.category.toUpperCase()}</span><ArrowUpRight/></div>
          <div className="project-content"><p className="project-category">{p.category} / CASE STUDY</p><h3>{p.title}</h3><p>{p.summary}</p><div className="project-bottom"><span>Explore case study</span><ArrowRight size={16}/></div></div>
        </motion.button>)}</div>
      </section>

      <section className="architecture-callout"><div className="section-wrap architecture-inner"><div><p className="eyebrow">ENGINEERING NOTEBOOK</p><h2>Architecture should be<br/><span>experienced, not just described.</span></h2><p>Future releases will include interactive reference architectures, integration flows and technical deep-dives across ServiceNow and Salesforce.</p></div><div className="diagram-preview"><div className="diagram-node node-a">BUSINESS<br/>SYSTEMS</div><div className="diagram-line"/><div className="diagram-node node-b">INTEGRATION<br/>LAYER</div><div className="diagram-line"/><div className="diagram-node node-c">PLATFORM<br/>ECOSYSTEM</div><div className="diagram-label">ILLUSTRATIVE ARCHITECTURE</div></div></div></section>

      <section className="section-wrap section-block" id="credentials">
        <div className="section-heading"><div><p className="eyebrow">05 / CREDENTIALS</p><h2>Built on learning.<br/><span>Proven through delivery.</span></h2></div><p className="section-aside">Certifications and continuous learning complement hands-on enterprise delivery. Verification links can be added alongside each credential.</p></div>
        <div className="credential-grid">{certifications.map(c => <div className="credential-card" key={c.name}><div className="credential-icon"><CheckCircle2/></div><div><h3>{c.name}</h3><p>{c.issuer}</p></div><span>{c.status}</span></div>)}</div>
        <div className="feedback-heading"><div><p className="eyebrow">A WORD FROM THE PEOPLE</p><h3>Professional feedback</h3></div><p>Replace these placeholders with genuine, approved recommendations.</p></div>
        <div className="testimonial-grid">{testimonials.map((t, i) => <div className="testimonial" key={i}><div className="quote-mark">“</div><p>{t.quote}</p><div><b>{t.person}</b><small>{t.context}</small></div></div>)}</div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-grid">
        <div className="contact-copy"><p className="eyebrow">06 / START A CONVERSATION</p><h2>Have a complex<br/><span>problem to solve?</span></h2><p>Tell me what you're building, improving or integrating. I'll respond to explore whether I can help.</p>
          <a className="contact-email" href={`mailto:${profile.email}`}><Mail size={18}/>{profile.email}<ArrowUpRight size={16}/></a>
          <div className="contact-note"><span className="status-dot"/> {profile.availability}</div>
        </div>
        <form className="contact-form" onSubmit={submitContact}>
          <div className="form-heading"><h3>Project enquiry</h3><span>Typically takes 2 minutes</span></div>
          <div className="form-row"><label>Your name<input required minLength={2} maxLength={100} value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Jane Smith"/></label><label>Work email<input required type="email" maxLength={254} value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="jane@company.com"/></label></div>
          <label>Organization <span className="optional">Optional</span><input maxLength={120} value={form.company} onChange={e => setForm({...form, company:e.target.value})} placeholder="Company or organization"/></label>
          <label>What can I help with?<select value={form.service} onChange={e => setForm({...form, service:e.target.value})}>{services.map(s => <option key={s.title}>{s.title}</option>)}<option>Other / Not sure yet</option></select></label>
          <label>Tell me a little about the project<textarea required minLength={20} maxLength={4000} rows={4} value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="The challenge, your goals, timeline..."/></label>
          <label className="honeypot" aria-hidden="true">Leave this field empty<input tabIndex={-1} autoComplete="off" value={form.website} onChange={e => setForm({...form, website:e.target.value})}/></label>
          <button className="button button-primary submit-button" type="submit" disabled={sending}>{sending ? "Sending..." : "Send project enquiry"} <ArrowUpRight size={17}/></button>
          {formMessage && <p className="form-message" role="status">{formMessage}</p>}
          <small className="privacy-note">Please don't include passwords, confidential data or sensitive personal information.</small>
        </form>
      </div></section>
    </main>
    <footer className="footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">YN</span><span><b>{profile.name}</b><small>ENTERPRISE TECHNOLOGY ARCHITECT</small></span></a><p>© {new Date().getFullYear()} {profile.name}. Built with intent.</p><div className="footer-links"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/></a><a href={`mailto:${profile.email}`}><Mail size={17}/></a></div></div></footer>

    <AnimatePresence>{activeProject && (() => { const p = projects.find(x => x.id === activeProject); if (!p) return null; return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setActiveProject(null)}><motion.div className="project-modal" initial={{y:30, opacity:0}} animate={{y:0, opacity:1}} exit={{y:20, opacity:0}} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close"><X/></button><p className="eyebrow">{p.category} / CASE STUDY</p><h2>{p.title}</h2><p className="modal-summary">{p.summary}</p>{[["The challenge",p.challenge],["Approach",p.approach],["Outcome",p.outcome]].map(([label, value]) => <div className="modal-section" key={label}><h3>{label}</h3><p>{value}</p></div>)}<div className="tag-list">{p.stack.map(s => <span key={s}>{s}</span>)}</div><p className="disclaimer">{p.note}</p><a className="button button-primary" href="#contact" onClick={() => setActiveProject(null)}>Discuss a similar challenge <ArrowUpRight size={16}/></a></motion.div></motion.div> })()}</AnimatePresence>
  </div>;
}

export default App;