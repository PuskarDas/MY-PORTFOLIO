import { useState } from "react";
import {
  ArrowUpRight,
  BookOpenCheck,
  Bot,
  Braces,
  CheckCircle2,
  Database,
  Github,
  Linkedin,
  Mail,
  Menu,
  Server,
  Sparkles,
  X,
} from "lucide-react";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const stats = [
  { label: "Core Focus", value: "AI + Backend" },
  { label: "Primary Stack", value: "React, Python, Java, SQL" },
  { label: "Current Goal", value: "Internship / Entry Role" },
];

const projects = [
  {
    title: "AI Interview Coach",
    type: "AI Web Application",
    icon: Bot,
    description:
      "A real-time interview preparation tool with structured prompts, response capture, and feedback-focused practice flows.",
    highlights: [
      "React interface for guided practice sessions",
      "FastAPI-ready backend architecture",
      "Designed around quick feedback and repeat use",
    ],
    tech: ["React", "FastAPI", "Python", "AI"],
  },
  {
    title: "Library Management System",
    type: "Database Application",
    icon: BookOpenCheck,
    description:
      "A Java and Oracle SQL system for managing book records, users, and administrative library workflows.",
    highlights: [
      "CRUD operations for library records",
      "JDBC database connectivity",
      "Clear desktop workflow for admins",
    ],
    tech: ["Java", "JDBC", "Oracle SQL"],
  },
  {
    title: "Portfolio Website",
    type: "Frontend Project",
    icon: Braces,
    description:
      "A modern React portfolio built with reusable sections, responsive layouts, and polished presentation for recruiters.",
    highlights: [
      "Vite-powered React project setup",
      "Responsive and accessible UI patterns",
      "Easy content structure for future updates",
    ],
    tech: ["React", "Vite", "CSS"],
  },
];

const skills = [
  { name: "React", level: 82 },
  { name: "JavaScript", level: 78 },
  { name: "Python", level: 75 },
  { name: "Java", level: 72 },
  { name: "SQL", level: 80 },
  { name: "Cloud Basics", level: 62 },
];

const services = [
  {
    icon: Server,
    title: "Backend Systems",
    text: "API structure, data handling, and server-side logic with practical maintainability in mind.",
  },
  {
    icon: Database,
    title: "Database Workflows",
    text: "Relational schemas, SQL queries, and application-level database integration.",
  },
  {
    icon: Sparkles,
    title: "AI Product Ideas",
    text: "Useful AI-assisted workflows that are shaped around real user tasks, not just demos.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [plant, setPlant] = useState("");
  const [animal, setAnimal] = useState("");
  const [poem, setPoem] = useState("");

  const closeMenu = () => setMenuOpen(false);

  const generatePoem = () => {
    const plantName = plant.trim() || "orchid";
    const animalName = animal.trim() || "dolphin";

    setPoem(`The ${plantName} and the ${animalName}

The ${plantName} stood steady in the morning light,
while the ${animalName} moved with quiet delight.
One held the ground, one followed the stream,
together they carried a small bright dream.`);
  };

  const resetPoem = () => {
    setPlant("");
    setAnimal("");
    setPoem("");
  };

  return (
    <div className="app">
      <header className="site-header">
        <nav className="navbar container" aria-label="Primary navigation">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">PD</span>
            <span>PUSKAR DAS</span>
          </a>

          <button
            className="menu-button"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div className={`nav-panel ${menuOpen ? "is-open" : ""}`}>
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a className="nav-button" href="mailto:puskardasofficial@gmail.com" onClick={closeMenu}>
              Hire Me
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero section-pad">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">IT Graduate / Software Developer</p>
              <h1>Building useful AI tools and dependable software systems.</h1>
              <p className="hero-text">
                I am PUSKAR DAS, a developer focused on React interfaces, Python APIs,
                Java applications, and SQL-backed systems. I like building products that
                are clean, practical, and easy to understand.
              </p>

              <div className="hero-actions">
                <a className="btn btn-primary" href="#projects">
                  View Projects
                  <ArrowUpRight size={18} />
                </a>
                <a className="btn btn-secondary" href="#contact">
                  Contact Me
                </a>
              </div>
            </div>

            <aside className="profile-card" aria-label="Profile summary">
              <div className="profile-top">
                <img
                  src="https://github.com/PuskarDas.png"
                  alt="PUSKAR DAS profile"
                  className="avatar"
                />
                <div>
                  <span className="availability">Available for opportunities</span>
                  <h2>PUSKAR DAS</h2>
                  <p>AI applications, backend systems, Java, SQL, and cloud foundations.</p>
                </div>
              </div>
              <div className="profile-list">
                {stats.map((item) => (
                  <div key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="section-pad section-light">
          <div className="container value-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className="value-card" key={service.title}>
                  <Icon size={24} />
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="projects" className="section-pad">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Featured Work</p>
              <h2>Projects shaped around real use cases.</h2>
              <p>
                Each project highlights a practical engineering area: AI workflows,
                database-backed applications, and polished frontend delivery.
              </p>
            </div>

            <div className="project-grid">
              {projects.map((project) => {
                const Icon = project.icon;
                return (
                  <article className="project-card" key={project.title}>
                    <div className="project-icon">
                      <Icon size={24} />
                    </div>
                    <span className="project-type">{project.type}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ul>
                      {project.highlights.map((highlight) => (
                        <li key={highlight}>
                          <CheckCircle2 size={16} />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="tag-row">
                      {project.tech.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="experience" className="section-pad section-dark">
          <div className="container timeline-grid">
            <div className="section-heading">
              <p className="eyebrow">Experience Direction</p>
              <h2>Ready for teams that care about learning fast and building clearly.</h2>
            </div>

            <div className="timeline">
              <article>
                <span>Now</span>
                <h3>Portfolio and project building</h3>
                <p>
                  Strengthening React, backend development, SQL workflows, and deployment
                  fundamentals through focused projects.
                </p>
              </article>
              <article>
                <span>Next</span>
                <h3>Internship or entry-level software role</h3>
                <p>
                  Looking to contribute to practical software, AI tools, data workflows,
                  and backend systems while learning from experienced teams.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="skills" className="section-pad">
          <div className="container skills-grid">
            <div className="section-heading">
              <p className="eyebrow">Skills</p>
              <h2>Tools I use to turn ideas into working software.</h2>
              <p>
                My stack is centered around frontend interfaces, backend logic, and
                database-driven applications.
              </p>
            </div>

            <div className="skill-panel">
              {skills.map((skill) => (
                <div className="skill-meter" key={skill.name}>
                  <div>
                    <strong>{skill.name}</strong>
                    <span>{skill.level}%</span>
                  </div>
                  <progress max="100" value={skill.level}>
                    {skill.level}%
                  </progress>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad section-light">
          <div className="container playground-grid">
            <div className="section-heading">
              <p className="eyebrow">Interactive Demo</p>
              <h2>A small React playground.</h2>
              <p>
                This keeps the portfolio interactive and shows basic state handling,
                controlled inputs, and rendered output in React.
              </p>
            </div>

            <div className="playground-card">
              <label htmlFor="plantInput">Plant</label>
              <input
                id="plantInput"
                value={plant}
                onChange={(event) => setPlant(event.target.value)}
                placeholder="Orchid"
              />

              <label htmlFor="animalInput">Animal</label>
              <input
                id="animalInput"
                value={animal}
                onChange={(event) => setAnimal(event.target.value)}
                placeholder="Dolphin"
              />

              <div className="button-row">
                <button className="btn btn-primary" type="button" onClick={generatePoem}>
                  Generate
                </button>
                <button className="btn btn-secondary" type="button" onClick={resetPoem}>
                  Reset
                </button>
              </div>

              <div className="poem-box" aria-live="polite">
                {poem || "Your generated poem will appear here."}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="footer section-pad">
        <div className="container footer-grid">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let us build something useful.</h2>
            <p>
              I am open to internships, entry-level software roles, and projects
              involving AI tools, SQL systems, or backend development.
            </p>
          </div>

          <div className="social-links" aria-label="Social links">
            <a href="https://github.com/PuskarDas" target="_blank" rel="noreferrer">
              <Github size={18} />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/puskar-das-058a45276/" target="_blank" rel="noreferrer">
              <Linkedin size={18} />
              LinkedIn
            </a>
            <a href="mailto:your-email@example.com">
              <Mail size={18} />
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
