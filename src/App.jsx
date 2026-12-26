import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Menu, X, Code2, Database, BrainCircuit, Layers3, Terminal, GraduationCap, Sparkles, ExternalLink, Mail, MapPin, Download, CheckCircle2 } from "lucide-react";

const nav = ["About", "Skills", "Projects", "Education", "Contact"];
const skills = [
  { title: "Languages", icon: Code2, items: ["Java", "Python", "JavaScript", "SQL"] },
  { title: "Frontend", icon: Layers3, items: ["React", "HTML5", "CSS3", "Responsive UI"] },
  { title: "Backend", icon: Terminal, items: ["Spring Boot", "Hibernate", "REST APIs", "Core Java"] },
  { title: "Data & AI", icon: BrainCircuit, items: ["MySQL", "Pandas", "NumPy", "ML concepts"] },
  { title: "Tools", icon: Database, items: ["Git", "GitHub", "Postman", "VS Code"] }
];
const projects = [
  { n:"01", title:"Smart Attendance System", category:"Full Stack", status:"In development", desc:"A role-based attendance platform with an admin and student experience, backed by REST APIs and database storage. Exploring Python-based face and voice recognition as an attendance input.", tech:["React","Spring Boot","MySQL","Python"], symbol:"◉", tone:"violet" },
  { n:"02", title:"Rib Fracture Detection", category:"AI / Data Science", status:"Academic project", desc:"A deep-learning project focused on identifying rib fractures in medical imaging, exploring object-detection workflows and model evaluation.", tech:["Python","PyTorch","OpenCV","Computer Vision"], symbol:"⌁", tone:"cyan", link:"https://arxiv.org/abs/2306.13301", linkText:"Research reference" },
  { n:"03", title:"EazyTrip", category:"AI / Data Science", status:"Project", desc:"A travel-planning concept that recommends destinations and trip itineraries using preferences such as budget and duration.", tech:["Python","HTML","CSS","JavaScript"], symbol:"✳", tone:"orange" },
  { n:"04", title:"Credit Card Fraud Detection", category:"AI / Data Science", status:"Project", desc:"An exploration of supervised learning for fraud detection on imbalanced transaction data, including sampling and model comparison techniques.", tech:["Python","Scikit-learn","Pandas","NumPy"], symbol:"⌗", tone:"green" },
  { n:"05", title:"Student Management System", category:"Full Stack", status:"Repository", desc:"A student-focused application repository. Visit GitHub to inspect the source and current implementation.", tech:["Application Development","GitHub"], symbol:"▤", tone:"blue", link:"https://github.com/Jagadesh5103/Student_Management", linkText:"View repository" },
  { n:"06", title:"Online Quiz", category:"Full Stack", status:"Repository", desc:"An online quiz application repository. Visit GitHub to explore the available source and implementation.", tech:["Web Development","GitHub"], symbol:"✓", tone:"pink", link:"https://github.com/Jagadesh5103/online_quiz", linkText:"View repository" }
];
const fade = { hidden:{opacity:0,y:22}, visible:{opacity:1,y:0,transition:{duration:.5,ease:"easeOut"}} };
function Heading({ eyebrow, title, accent }) { return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title} <em>{accent}</em></h2></div>; }

export default function App() {
  const [menu,setMenu] = useState(false);
  const [filter,setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter(p => p.category === filter);
  return <div className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <a className="brand" href="#home"><span className="brand-mark">J<span>.</span></span><span>JAGADESH <small>/ PORTFOLIO</small></span></a>
      <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
      <nav className={menu?"nav-links open":"nav-links"}>{nav.map(x=><a key={x} href={"#"+x.toLowerCase()} onClick={()=>setMenu(false)}>{x}</a>)}<a className="nav-cta" href="#contact" onClick={()=>setMenu(false)}>Let's talk <ArrowUpRight size={15}/></a></nav>
    </header>
    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><i/> OPEN TO OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M JAGADESH <span>✳</span></p>
          <motion.h1 initial="hidden" animate="visible" variants={fade}>I build digital<br/>experiences with <em>purpose.</em></motion.h1>
          <motion.p className="hero-description" initial="hidden" animate="visible" variants={fade} transition={{delay:.12}}>Java Full Stack Developer focused on building useful web applications with React and Spring Boot — while exploring AI and data-driven solutions.</motion.p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button ghost" href="https://raw.githubusercontent.com/Jagadesh5103/portfolio/react-portfolio-redesign/files/Jagadesh_Resume.pdf" target="_blank" rel="noreferrer"><Download size={16}/> View resume</a></div>
          <div className="hero-socials"><a href="https://github.com/Jagadesh5103" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/in/jagadesh-a-05609728b/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><span><MapPin size={15}/> Tamil Nadu, India</span></div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:.7}}>
          <div className="visual-grid"/><div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="portrait-frame"><img src="https://raw.githubusercontent.com/Jagadesh5103/portfolio/react-portfolio-redesign/images/prof.jpg" alt="Jagadesh portrait"/><div className="portrait-overlay"/></div>
          <div className="floating-card card-code"><Code2 size={18}/><span>Full Stack<br/><b>Development</b></span></div>
          <div className="floating-card card-ai"><BrainCircuit size={18}/><span>Curious about<br/><b>AI & Data</b></span></div>
          <span className="hero-index">01 <i>—</i> 05</span>
        </motion.div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section-wrap section-pad" id="about">
        <Heading eyebrow="A LITTLE INTRODUCTION" title="More than code." accent="A mindset."/>
        <div className="about-grid">
          <motion.div variants={fade} initial="hidden" whileInView="visible" viewport={{once:true}}>
            <p className="large-copy">I enjoy turning ideas into <em>working software</em> — from the first interface to the logic behind it.</p>
            <p className="body-copy">I'm pursuing an M.E. in Computer Science and Engineering (Data Science), building on my B.E. in CSE. My current direction is Java full-stack development, with a growing interest in machine learning and practical data science.</p>
          </motion.div>
          <div className="about-facts">
            {[["01","Build","Creating responsive interfaces and backend-driven applications."],["02","Explore","Learning how AI and data can solve meaningful problems."],["03","Improve","Practising, iterating, and making every project a learning experience."]].map(([n,t,d])=><div className="fact-card" key={n}><span>{n}</span><div><b>{t}</b><p>{d}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="skills section-pad" id="skills"><div className="section-wrap">
        <Heading eyebrow="TOOLS I WORK WITH" title="My technical" accent="toolkit."/>
        <p className="section-intro">A practical set of technologies I use in projects and continue to develop.</p>
        <div className="skill-grid">{skills.map(({title,icon:Icon,items},i)=><motion.article className="skill-card" key={title} variants={fade} initial="hidden" whileInView="visible" viewport={{once:true}} transition={{delay:i*.06}}><div className="skill-icon"><Icon size={21}/></div><h3>{title}</h3><div className="skill-tags">{items.map(x=><span key={x}>{x}</span>)}</div></motion.article>)}</div>
      </div></section>

      <section className="section-wrap section-pad" id="projects">
        <Heading eyebrow="SELECTED WORK & EXPLORATIONS" title="Projects with" accent="purpose."/>
        <div className="project-toolbar"><p className="section-intro">Academic work, application builds, and ideas in progress.</p><div className="filters">{["All","Full Stack","AI / Data Science"].map(x=><button key={x} onClick={()=>setFilter(x)} className={filter===x?"filter active":"filter"}>{x}</button>)}</div></div>
        <div className="project-grid">{shown.map((p,i)=><motion.article layout variants={fade} initial="hidden" whileInView="visible" viewport={{once:true}} className="project-card" key={p.n}>
          <div className={"project-art "+p.tone}><span>{p.symbol}</span><small>{p.n} / 06</small><i/></div>
          <div className="project-content"><div className="project-meta"><span>{p.category}</span><small>{p.status}</small></div><h3>{p.title}</h3><p>{p.desc}</p><div className="project-stack">{p.tech.map(t=><span key={t}>{t}</span>)}</div>{p.link?<a className="project-link" href={p.link} target="_blank" rel="noreferrer">{p.linkText} <ArrowUpRight size={15}/></a>:<span className="project-link muted">Project overview <ArrowRight size={15}/></span>}</div>
        </motion.article>)}</div>
        <div className="github-callout"><div><Github size={24}/><div><b>More code on GitHub</b><p>Explore repositories, experiments, and ongoing work.</p></div></div><a className="button ghost" href="https://github.com/Jagadesh5103" target="_blank" rel="noreferrer">Visit GitHub <ExternalLink size={15}/></a></div>
      </section>

      <section className="education section-pad" id="education"><div className="section-wrap">
        <Heading eyebrow="LEARNING JOURNEY" title="Education &" accent="growth."/>
        <div className="timeline">
          <div className="timeline-item"><div className="timeline-marker"><GraduationCap size={19}/></div><div><span className="eyebrow">CURRENTLY PURSUING</span><h3>M.E. — Computer Science and Engineering</h3><p>Specialization: Data Science</p><span className="timeline-note"><CheckCircle2 size={14}/> In progress</span></div></div>
          <div className="timeline-item"><div className="timeline-marker"><GraduationCap size={19}/></div><div><span className="eyebrow">2021 — 2025</span><h3>B.E. — Computer Science and Engineering</h3><p>University College of Engineering, Tindivanam<br/>A Constituent College of Anna University, Chennai.</p></div></div>
        </div>
      </div></section>

      <section className="section-wrap section-pad" id="contact"><div className="contact-panel">
        <div className="contact-glow"/><span className="eyebrow"><Sparkles size={14}/> HAVE A PROJECT IN MIND?</span>
        <h2>Let's build something<br/><em>meaningful.</em></h2>
        <p>I'm open to connecting with developers, teams, and opportunities where I can learn, contribute, and build useful products.</p>
        <div className="contact-actions"><a className="button primary" href="https://www.linkedin.com/in/jagadesh-a-05609728b/" target="_blank" rel="noreferrer"><Mail size={16}/> Connect on LinkedIn <ArrowUpRight size={16}/></a><a className="button ghost" href="https://github.com/Jagadesh5103" target="_blank" rel="noreferrer"><Github size={16}/> GitHub profile</a></div>
      </div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">J<span>.</span></span> JAGADESH</a><p>Designed & built with curiosity. © {new Date().getFullYear()} Jagadesh A.</p><a className="back-top" href="#home">BACK TO TOP ↑</a></footer>
  </div>;
}
