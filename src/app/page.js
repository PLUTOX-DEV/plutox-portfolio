'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Twitter, Send, Mail, Code2, Layers3, Cpu, Globe2, Menu, X, ExternalLink, Sparkles, Terminal, ChevronRight } from 'lucide-react';

const projects = [
  { name:'OOU Navigator', type:'Product · Education', category:'Full-stack', year:'2026', description:'A campus discovery and navigation experience designed to help new students find important places and move around campus with confidence.', stack:['React','Vite','Maps'], link:'https://oou-navigator-starter.vercel.app', featured:true, status:'Live' },
  { name:'CryptoDrip', type:'Client / Brand Website', category:'Web3', year:'2026', description:'A Web3 creator portfolio focused on crypto marketing, community growth and proof of work.', stack:['React','TanStack Start','CSS'], link:'https://cryptodrip.vercel.app', featured:true, status:'Live' },
  { name:'Donny Crypt', type:'Client Portfolio', category:'Web3', year:'2026', description:'A personal brand website for a crypto trader and community builder, presenting services, social proof and community activity.', stack:['Next.js','React','CSS'], link:'https://donny-crypt-portfolio.vercel.app', featured:true, status:'Live' },
  { name:'Chloe Mini App', type:'Telegram Mini App', category:'Web3', year:'2026', description:'A Telegram-connected runner game concept with player identity, score tracking and a mini-app experience.', stack:['JavaScript','React','Telegram WebApp'], link:'https://chloe-alpha-red.vercel.app', featured:true, status:'Live' },
  { name:'AlphaDAO', type:'Web3 Platform', category:'Web3', year:'2025', description:'Contributed backend development to a Web3 community platform, including authentication and application features.', stack:['React','Node.js','MongoDB'], link:'https://alphadao.vercel.app', featured:true, status:'Live' },
  { name:'Lowisa AI', type:'AI Community Assistant', category:'AI', year:'2025', description:'A Telegram AI assistant for community support, coding explanations and project education.', stack:['Node.js','MongoDB','OpenRouter'], link:'https://lowisa.dev', featured:true, status:'Live' },
  { name:'DeepBook Landing', type:'Web3 Landing Page', category:'Web3', year:'2026', description:'A cinematic community-made landing page concept for DeepBook and the Sui ecosystem.', stack:['Next.js','React','Motion'], link:'https://deepbook-cinematic-landing.vercel.app', status:'Live' },
  { name:'TIE DAO', type:'Web3 Platform', category:'Web3', year:'2025', description:'Backend development contribution for a DAO-focused Web3 project. Public deployment and database health require a fresh check.', stack:['Node.js','MongoDB','Web3'], link:'https://tiesdao-websitexr.vercel.app', status:'Review' },
  { name:'HolderXR', type:'Web3 Product', category:'Web3', year:'2025', description:'A deployed Web3 project from the HolderXR product family.', stack:['Vite','JavaScript','Web3'], link:'https://holderxr.vercel.app', status:'Live' },
  { name:'Phantom', type:'Web3 Interface', category:'Web3', year:'2025', description:'A deployed web project in the Web3 portfolio. Detailed product scope to be confirmed before publishing a case study.', stack:['Vite','JavaScript'], link:'https://phantom-taupe.vercel.app', status:'Live' },
  { name:'E-com TON', type:'E-commerce', category:'Full-stack', year:'2025', description:'A TON ecosystem e-commerce project, bringing product discovery and commerce into a web experience.', stack:['React','TON','JavaScript'], link:'https://e-com-ton.vercel.app', status:'Live' },
  { name:'PlutoxAI', type:'AI Experiment', category:'AI', year:'2025', description:'An AI-focused project in the Plutox product portfolio. Its current deployment needs repair before it can be presented as live.', stack:['Node.js','AI','JavaScript'], link:'https://plutoxai.vercel.app', status:'Repair' },
];

const skills = [
  { title:'Frontend', icon:Code2, items:['React','Next.js','JavaScript','Tailwind CSS','Framer Motion'] },
  { title:'Backend', icon:Layers3, items:['Node.js','Express','Django','REST APIs','MongoDB','MySQL'] },
  { title:'Web3', icon:Globe2, items:['Wallet integration','TON','Base','Solana ecosystem','Smart contract integration'] },
  { title:'AI & Tools', icon:Cpu, items:['OpenRouter','AI integrations','Git & GitHub','Vercel','Figma'] },
];

const filters=['All','Full-stack','Web3','AI'];

function SectionTitle({eyebrow,title,copy}) { return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>; }

export default function Home() {
  const [filter,setFilter]=useState('All');
  const [menuOpen,setMenuOpen]=useState(false);
  const visible=useMemo(()=>filter==='All'?projects:projects.filter(p=>p.category.toLowerCase()===filter.toLowerCase()),[filter]);
  const nav=[['Work','#work'],['About','#about'],['Skills','#skills'],['Experience','#experience'],['Contact','#contact']];
  return <main className="portfolio-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/><div className="ambient ambient-three"/><div className="noise-layer"/>
    <header className="topbar"><a className="brand" href="#home"><span className="brand-mark">P<span>.</span></span><span>PLUTOX<small>DEVELOPER / BUILDER</small></span></a>
      <nav className={menuOpen?'nav-links nav-open':'nav-links'}>{nav.map(([label,href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="top-cta" href="mailto:okeniyihakeem18@gmail.com">Let’s talk <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <section className="hero section-wrap" id="home">
      <motion.div className="hero-copy" initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:.8,ease:[.22,1,.36,1]}}><div className="availability"><span/> AVAILABLE FOR SELECT PROJECTS</div>
        <p className="hero-kicker">HEY, I’M PLUTOX —</p>
        <h1>Building digital<br/><span>experiences</span><br/>that move ideas.</h1>
        <p className="hero-description">Web app developer crafting thoughtful products across full-stack engineering, Web3 and AI. I turn ambitious ideas into useful, working software.</p>
        <div className="hero-actions"><a className="button-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="button-ghost" href="https://github.com/PLUTOX-DEV" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a></div>
        <div className="hero-meta"><span><b>2024</b> BUILDING SINCE</span><i/><span><b>12</b> SELECTED PROJECTS</span><i/><span><b>03</b> CORE DOMAINS</span></div>
      </motion.div>
      <motion.div className="hero-visual" initial={{opacity:0,scale:.88,rotate:-4}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1.1,delay:.15,ease:[.16,1,.3,1]}}><div className="visual-grid"/><div className="graphic-ring ring-one"/><div className="graphic-ring ring-two"/><div className="graphic-ring ring-three"/><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="core-glow"><div className="core-logo">P<span>X</span></div></div><span className="graphic-particle particle-one"/><span className="graphic-particle particle-two"/><span className="graphic-particle particle-three"/><span className="graphic-particle particle-four"/><div className="float-card card-code"><Terminal size={15}/><span>const idea = build();</span></div><div className="float-card card-stack"><span className="pulse-dot"/> SHIPPING REAL PRODUCTS</div><div className="visual-caption">CREATIVE ENGINEERING<br/>/ EST. 2024</div><span className="visual-index">001 — 012</span></motion.div>
    </section>

    <section className="ticker"><div className="ticker-track"><span>BUILD</span><b>✳</b><span>EXPERIMENT</span><b>✳</b><span>SHIP</span><b>✳</b><span>ITERATE</span><b>✳</b><span>BUILD</span><b>✳</b><span>EXPERIMENT</span><b>✳</b><span>SHIP</span><b>✳</b><span>ITERATE</span><b>✳</b></div></section>

    <section className="section-wrap work-section" id="work"><SectionTitle eyebrow="SELECTED WORK / 2024—2026" title={<>Proof, not just <span>promises.</span></>} copy="A selection of products, platforms and experiments I’ve helped bring to life. Explore the live builds and inspect the work."/>
      <div className="work-toolbar"><div className="work-count"><span>12</span> PROJECTS / PORTFOLIO INDEX</div><div className="filters">{filters.map(f=><button key={f} className={filter===f?'filter active':'filter'} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
      <div className="project-grid">{visible.map((p,i)=><motion.article className="project-card" key={p.name} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.35,delay:(i%3)*.06}}>
        <div className="project-art"><div className="art-lines"/><span className="art-number">{String(i+1).padStart(2,"0")}</span><span className="art-monogram">{p.name.split(' ').map(w=>w[0]).join('').slice(0,3)}</span><span className="art-category">{p.category.toUpperCase()}</span><a href={p.link} target="_blank" rel="noreferrer" className="project-open" aria-label={'Open '+p.name}><ArrowUpRight/></a></div>
        <div className="project-info"><div className="project-overline"><span>{p.type}</span><span className={p.status==='Live'?'status-live':'status-review'}>{p.status}</span></div><div className="project-title-row"><h3>{p.name}</h3><span>{p.year}</span></div><p>{p.description}</p><div className="tag-list">{p.stack.map(t=><span key={t}>{t}</span>)}</div><a className="project-link" href={p.link} target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={15}/></a></div>
      </motion.article>)}</div>
      <p className="portfolio-note">Project descriptions reflect known contributions and deployment records. Some older experiments need updated screenshots or deeper verification before being treated as complete case studies.</p>
    </section>

    <section className="about-section" id="about"><div className="section-wrap about-layout"><div><SectionTitle eyebrow="A LITTLE ABOUT ME" title={<>Curious mind.<br/><span>Builder energy.</span></>}/></div><div className="about-body"><p className="about-lead">I’m Okeniyi Hakeem, known online as <strong>Plutox</strong> — a web app developer who loves building.</p><p>I work across the product stack, from shaping interfaces to connecting APIs and building the systems behind them. My interests sit at the intersection of useful software, emerging technology and strong user experience.</p><p>I enjoy taking an idea from a rough concept to a deployed product, learning quickly, collaborating with teams and improving the details that make software feel complete.</p><div className="about-signature">PLUTOX <span>✳</span></div></div></div></section>

    <section className="section-wrap skills-section" id="skills"><SectionTitle eyebrow="MY TOOLKIT" title={<>Tools for turning ideas<br/><span>into reality.</span></>} copy="A practical stack for designing, developing and shipping modern digital products."/><div className="skills-grid">{skills.map((s,i)=><div className="skill-card" key={s.title}><div className="skill-card-head"><span>0{i+1}</span><s.icon size={22}/></div><h3>{s.title}</h3><div className="skill-items">{s.items.map(x=><span key={x}>{x}</span>)}</div></div>)}</div></section>

    <section className="experience-section" id="experience"><div className="section-wrap"><SectionTitle eyebrow="THE JOURNEY" title={<>Building with teams,<br/><span>learning by shipping.</span></>}/><div className="timeline"><div className="timeline-item"><span className="timeline-year">2025 — NOW</span><div><h3>Web3 Backend Developer <span>/ AlphaDAO</span></h3><p>Contributing to backend features and product development for a Web3 community platform.</p></div><span className="timeline-type">CONTRIBUTION</span></div><div className="timeline-item"><span className="timeline-year">2025 — NOW</span><div><h3>Backend Developer <span>/ TIE DAO</span></h3><p>Backend development contribution to a DAO-focused Web3 project.</p></div><span className="timeline-type">CONTRIBUTION</span></div><div className="timeline-item"><span className="timeline-year">2024</span><div><h3>Web App Development <span>/ Aptech</span></h3><p>Completed web application development training, building a foundation in frontend and backend engineering.</p></div><span className="timeline-type">EDUCATION</span></div></div></div></section>

    <section className="contact-section section-wrap" id="contact"><div className="contact-panel"><div className="contact-orb"/><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let’s build<br/><span>something real.</span></h2><p>Have an idea, a team that needs a builder, or a product worth bringing to life? I’m open to meaningful collaborations.</p><a className="button-primary" href="mailto:okeniyihakeem18@gmail.com">Start a conversation <ArrowUpRight size={17}/></a><div className="contact-decoration">PX / 2026</div></div></section>

    <footer className="footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark">P<span>.</span></span><span>PLUTOX<small>BUILDING WHAT’S NEXT.</small></span></a><div className="socials"><a href="https://github.com/PLUTOX-DEV" aria-label="GitHub"><Github/></a><a href="https://x.com/Plutoxofweb3" aria-label="X"><Twitter/></a><a href="https://t.me/plutoxofweb3" aria-label="Telegram"><Send/></a><a href="mailto:okeniyihakeem18@gmail.com" aria-label="Email"><Mail/></a></div><span className="copyright">© 2026 PLUTOX. BUILT WITH INTENTION.</span><a className="back-top" href="#home">BACK TO TOP ↑</a></footer>
  </main>;
}
