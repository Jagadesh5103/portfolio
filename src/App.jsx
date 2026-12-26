import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Menu, X,
  Code2, Database, BrainCircuit, Layers3, Terminal, GraduationCap,
  Sparkles, ExternalLink, Mail, MapPin, Download, CheckCircle2
} from "lucide-react";

const navItems = ["About", "Skills", "Projects", "Education", "Contact"];

const skills = [
  { title: "Languages", icon: Code2, items: ["Java", "Python", "JavaScript", "SQL"] },
  { title: "Frontend", icon: Layers3, items: ["React", "HTML5", "CSS3", "Responsive UI"] },
  { title: "Backend", icon: Terminal, items: ["Spring Boot", "Hibernate", "REST APIs", "Core Java"] },
  { title: "Data & AI", icon: BrainCircuit, items: ["MySQL", "Pandas", "NumPy", "Machine Learning concepts"] },
  { title: "Tools", icon: Database, items: ["Git", "GitHub", "Postman", "VS Code"] },
];

const projects = [
  {
    number: "01", title: "Smart Attendance System", category: "Full Stack",
    status: "In development",
    description: "A role-based attendance platform with an admin and student experience, backed by a REST API and database. Exploring Python-based face and voice recognition as an attendance input.",
    stack: ["React", "Spring Boot", "MySQL", "Python"],
    icon: "◉", tone: "violet",
  },
  {
    number: "02", title: "Rib Fracture Detection", category: "AI / Data Science",
    status: "Academic project",
    description: "A deep-learning project focused on identifying rib fractures in medical imaging, exploring object-detection workflows and model evaluation.",
    stack: ["Python", "PyTorch", "OpenCV", "Computer Vision"],
    icon: "⌁", tone: "cyan",
    link: "https://arxiv.org/abs/2306.13301", linkLabel: "Research reference",
  },
  {
    number: "03", title: "EazyTrip", category: "AI / Data Science",
    status: "Project",
    description: "A travel-planning concept that recommends destinations and trip itineraries using preferences such as budget and duration.",
    stack: ["Python", "HTML", "CSS", "JavaScript"],
    icon: "✳", tone: "orange",
  },
  {
    number: "04", title: "Credit Card Fraud Detection", category: "AI / Data Science",
    status: "Project",
    description: "An exploration of supervised learning for fraud detection on imbalanced transaction data, including sampling and model comparison techniques.",
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    icon: "⌗", tone: "green",
  },
  {
    number: "05", title: "Student Management System", category: "Full Stack",
    status: "Repository",
    description: "A student-focused application repository. See the source repository for the current implementation and project details.",
    stack: ["Software Development", "GitHub"],
    icon: "▤", tone: "blue",
    link: "https://github.com/Jagadesh5103/Student_Management", linkLabel: "View repository",
  },
  {
    number: "06", title: "Online Quiz", category: "Full Stack",
    status: "Repository",
    description: "An online quiz application repository. Visit GitHub to explore the available source and implementation.",
    stack: ["Web Development", "GitHub"],
    icon: "✓", tone: "pink",
    link: "https://github.com/Jagadesh5103/online_quiz", linkLabel: "View repository",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function SectionHeading({ eyebrow, title, accent }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title} <span>{accent}</span></h2>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter((project) => project.category === filter);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#home" aria-label="Jagadesh home">
          <span className="brand-mark">J<span>.</span></span>
          <span>JAGADESH<span className="brand-muted"> / PORTFOLIO</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="availability" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <span className="availability-dot" /> OPEN TO OPPORTUNITIES
            </motion.div>
            <motion.p className="hero-kicker" variants={fadeUp} initial="hidden" animate="visible">HELLO, I'M JAGADESH <span>✳</span></motion.p>
            <motion.h1 variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.08 }}>
              I build digital<br />experiences with <em>purpose.</em>
            </motion.h1>
            <motion.p className="hero-description" variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.16 }}>
              Java Full Stack Developer focused on building useful web applications with React and Spring Boot — while exploring AI and data-driven solutions.
            </motion.p>
            <motion.div className="hero-actions" variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.24 }}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="/portfolio/files/Jagadesh_Resume.pdf" target="_blank" rel="noreferrer"><Download size={16} /> View resume</a>
            </motion.div>
            <motion.div className="hero-socials" variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.32 }}>
              <a href="https://github.com/Jagadesh5103" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href="https://www.linkedin.com/in/jagadesh-a-05609728b/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <span className="social-divider" />
              <span><MapPin size={15} /> Tamil Nadu, India</span>
            </motion.div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="visual-grid" />
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="portrait-frame">
              <img src="/portfolio/images/prof.jpg" alt="Portrait of Jagadesh" />
              <div className="portrait-overlay" />
            </div>
            <div className="floating-card card-code"><Code2 size={17} /><span>Full Stack<br /><b>Development</b></span></div>
            <div className="floating-card card-ai"><BrainCircuit size={18} /><span>Curious about<br /><b>AI & Data</b></span></div>
            <div className="hero-index">01 <span>—</span> 05</div>
          </motion.div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <SectionHeading eyebrow="A LITTLE INTRODUCTION" title="More than code." accent="A mindset." />
          <div className="about-grid">
            <motion.div className="about-statement" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="large-copy">I enjoy turning ideas into <span>working software</span> — from the first interface to the logic behind it.</p>
              <p className="body-copy">I'm pursuing an M.E. in Computer Science and Engineering (Data Science), building on my B.E. in CSE. My current direction is Java full-stack development, with a growing interest in machine learning and practical data science.</p>
            </motion.div>
            <div className="about-facts">
              <div className="fact-card"><span className="fact-number">01</span><div><b>Build</b><p>Creating responsive interfaces and backend-driven applications.</p></div></div>
              <div className="fact-card"><span className="fact-number">02</span><div><b>Explore</b><p>Learning how AI and data can solve meaningful problems.</p></div></div>
              <div className="fact-card"><span className="fact-number">03</span><div><b>Improve</b><p>Practising, iterating, and making every project a learning experience.</p></div></div>
            </div>
          </div>
        </section>

        <section className="skills section-pad" id="skills">
          <div className="section-wrap">
            <SectionHeading eyebrow="TOOLS I WORK WITH" title="My technical" accent="toolkit." />
            <p className="section-intro">A practical set of technologies I use in projects and continue to develop.</p>
            <div className="skill-grid">
              {skills.map(({ title, icon: Icon, items }, index) => (
                <motion.article className="skill-card" key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.07 }}>
                  <div className="skill-icon"><Icon size={21} /></div>
                  <h3>{title}</h3>
                  <div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects section-wrap section-pad" id="projects">
          <SectionHeading eyebrow="SELECTED WORK & EXPLORATIONS" title="Projects with" accent="purpose." />
          <div className="project-toolbar">
            <p className="section-intro">A selection of academic work, application builds, and ideas in progress.</p>
            <div className="filter-tabs" role="group" aria-label="Filter projects">
              {["All", "Full Stack", "AI / Data Science"].map((item) => (
                <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>
              ))}
            </div>
          </div>
          <div className="project-grid">
            {filteredProjects.map((project, index) => (
              <motion.article className="project-card" key={project.number} layout variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                <div className={`project-art ${project.tone}`}>
                  <span className="project-symbol">{project.icon}</span>
                  <span className="project-number">{project.number} / 06</span>
                  <div className="art-lines" />
                </div>
                <div className="project-content">
                  <div className="project-meta"><span>{project.category}</span><span className="project-status">{project.status}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                  {project.link ? <a className="project-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <ArrowUpRight size={15} /></a> : <span className="project-link muted-link">Project overview <ArrowRight size={15} /></span>}
                </div>
              </motion.article>
            ))}
          </div>
          <div className="github-callout">
            <div><Github size={23} /><div><b>More code on GitHub</b><p>Explore repositories, experiments, and ongoing work.</p></div></div>
            <a className="button button-ghost" href="https://github.com/Jagadesh5103" target="_blank" rel="noreferrer">Visit GitHub <ExternalLink size={15} /></a>
          </div>
        </section>

        <section className="education section-pad" id="education">
          <div className="section-wrap">
            <SectionHeading eyebrow="LEARNING JOURNEY" title="Education &" accent="growth." />
            <div className="timeline">
              <div className="timeline-item current">
                <div className="timeline-marker"><GraduationCap size={19} /></div>
                <div className="timeline-content"><span className="timeline-date">CURRENTLY PURSUING</span><h3>M.E. — Computer Science and Engineering</h3><p>Specialization: Data Science</p><span className="timeline-note"><CheckCircle2 size={14} /> In progress</span></div>
              </div>
              <div className="timeline-item">
                <div className="timeline-marker"><GraduationCap size={19} /></div>
                <div className="timeline-content"><span className="timeline-date">2021 — 2025</span><h3>B.E. — Computer Science and Engineering</h3><p>University College of Engineering, Tindivanam<br />A Constituent College of Anna University, Chennai.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact section-wrap section-pad" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" />
            <span className="eyebrow"><Sparkles size={14} /> HAVE A PROJECT IN MIND?</span>
            <h2>Let's build something<br /><em>meaningful.</em></h2>
            <p>I'm open to connecting with developers, teams, and opportunities where I can learn, contribute, and build useful products.</p>
            <div className="contact-actions">
              <a className="button button-primary" href="https://www.linkedin.com/in/jagadesh-a-05609728b/" target="_blank" rel="noreferrer"><Mail size={16} /> Connect on LinkedIn <ArrowUpRight size={16} /></a>
              <a className="button button-ghost" href="https://github.com/Jagadesh5103" target="_blank" rel="noreferrer"><Github size={16} /> GitHub profile</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">J<span>.</span></span><span>JAGADESH</span></a>
        <p>Designed & built with curiosity. © {new Date().getFullYear()} Jagadesh A.</p>
        <a className="back-top" href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
