
import { useState } from "react";
import "./App.css";
import heroImage from "./assets/hero.png";

const skills = [
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Machine Learning", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Python Libraries", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
];

const projects = [
  {
    number: "01",
    name: "CodeShade",
    type: "Chrome Extension",
    description:
      "A Chrome extension that transforms the LeetCode coding experience with 10 customizable themes and a personalized interface.",
    tech: ["JavaScript", "HTML", "CSS", "Manifest V3"],
    link: "https://github.com/ChiragRewaliya336/CodeShade",
    linkLabel: "GitHub",
    symbol: "</>",
    featured: true,
  },
  {
    number: "02",
    name: "Jarvis Agent",
    type: "AI Voice Assistant",
    description:
      "A Python-based voice assistant that uses speech recognition and text-to-speech to perform voice-driven tasks.",
    tech: ["Python", "Speech Recognition", "pyttsx3", "OpenAI API"],
    link: "https://github.com/ChiragRewaliya336/Jarvis-Agent",
    linkLabel: "GitHub",
    symbol: "AI",
    featured: true,
  },
  {
    number: "03",
    name: "Campus Academic Resource Management",
    type: "Full Stack Web Application",
    description:
      "A collaborative academic resource management platform with user and admin roles, resource management, and file upload functionality.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "MySQL"],
    link: "https://github.com/ChiragRewaliya336/Campus-Acadmic-Resource-Managament",
    linkLabel: "GitHub",
    symbol: "CARM",
    tag: "Collaborative Project",
  },
  {
    number: "04",
    name: "Photograph",
    type: "Photography Website",
    description:
      "A photography-themed landing page featuring a CSS-only sliding sidebar, interactive navigation menu, social icons, and smooth hover transitions.",
    tech: ["HTML", "CSS", "Font Awesome"],
    link: "https://github.com/ChiragRewaliya336/Web-projects/tree/main/Photograph",
    linkLabel: "GitHub",
    symbol: "IMG",
  },
  {
    number: "05",
    name: "Spotify Clone",
    type: "Music Player UI",
    description:
      "Recreated Spotify's desktop music-player interface with a sidebar, music library, playlist cards, navigation bar, and bottom playback control panel.",
    tech: ["HTML", "CSS", "Font Awesome"],
    link: "https://github.com/ChiragRewaliya336/Web-projects/tree/main/Spotify%20Clone",
    linkLabel: "GitHub",
    symbol: "♫",
  },
  {
    number: "06",
    name: "YouTube Clone",
    type: "Video Platform UI",
    description:
      "A YouTube-inspired homepage featuring a navigation sidebar, search bar, category filters, video thumbnails, and duration labels.",
    tech: ["HTML", "CSS", "Font Awesome"],
    link: "https://github.com/ChiragRewaliya336/Web-projects/tree/main/Youtube%20Clone",
    linkLabel: "GitHub",
    symbol: "▶",
  },
  {
    number: "07",
    name: "My Personal Portfolio",
    type: "First Personal Website",
    description:
      "My first self-built portfolio website — an important milestone in my development journey and the beginning of my personal web development experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://chiragrewaliya336.github.io/My-Portfolio/",
    linkLabel: "Live Preview",
    symbol: "✦",
    tag: "Personal Milestone",
  },
];

const socialLinks = [
  {
    name: "GitHub",
    icon: "github",
    url: "https://github.com/ChiragRewaliya336",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/chiragrewaliya030306/",
  },
  {
    name: "LeetCode",
    icon: "code",
    url: "https://leetcode.com/u/gZPNFF77K6/",
  },
];

function App() {
  const [showAllSkills, setShowAllSkills] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const visibleSkills = showAllSkills ? skills : skills.slice(0, 7);
  const visibleProjects = showAllProjects
    ? projects
    : projects.filter((project) => project.featured);

  return (
    <div className="portfolio" id="home">
      <header className="navbar">
        <a href="#home" className="logo">
          Chirag<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          href="/Resume.pdf"
          download="Chirag_Rewaliya_Resume.pdf"
          className="nav-button"
        >
          Download Resume <span>↓</span>
        </a>
      </header>

      <main>
        <section className="hero section-container">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="status-dot"></span>
              AVAILABLE FOR OPPORTUNITIES
            </p>

            <h1>
              <span className="hero-intro">Hey, I'm</span>
              <br />
              <span className="hero-name">Chirag Rewaliya.</span>
            </h1>

            <h2>Java Developer | DSA Enthusiast | AI/ML Learner</h2>

            <p className="hero-description">
              I enjoy building practical projects, solving problems through
              code, and continuously learning new technologies.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore Projects <span>↗</span>
              </a>

              <a href="#contact" className="secondary-button">
                Get in Touch <span>↗</span>
              </a>
            </div>

            <div className="social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-link"
                  aria-label={social.name}
                  title={social.name}
                >
                  {social.icon === "github" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.3-2.62 5.25-5.11 5.52.4.35.75 1.02.75 2.06v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                    </svg>
                  )}

                  {social.icon === "linkedin" && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.96V9.2h2.97v9.55ZM6.44 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.31 10.85h-2.96V14.1c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.73H9.5V9.2h2.85v1.3h.04c.4-.75 1.37-1.54 2.82-1.54 3.01 0 3.56 1.98 3.56 4.56v5.23Z" />
                    </svg>
                  )}

                  {social.icon === "code" && (
                    <span className="leetcode-icon">LC</span>
                  )}
                </a>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-glow"></div>
            <div className="hero-ring ring-one"></div>
            <div className="hero-ring ring-two"></div>

            <img
              src={heroImage}
              alt="Chirag Rewaliya"
              className="hero-image"
            />

            <div className="floating-code code-top">
              {"{ Code. Learn."}
            </div>

            <div className="floating-code code-bottom">
              {"Build. Grow. }"}
            </div>

            <div className="hero-index">01 / INTRODUCTION</div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="skills-heading">
            <span>MY TOOLKIT</span>
            <button
              className="view-skills-button"
              onClick={() => setShowAllSkills(!showAllSkills)}
            >
              {showAllSkills ? "Show Less ↑" : "View All Skills ↗"}
            </button>
          </div>

          <div className="skills-list">
            {visibleSkills.map((skill) => (
              <div className="skill-item" key={skill.name}>
                <img src={skill.icon} alt="" />
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section
          className={`dashboard-grid section-container ${showAllProjects ? "projects-expanded" : ""
            }`}
        >
          {!showAllProjects && (
            <div className="about-card panel" id="about">
              <div className="section-label">
                <span>01</span> ABOUT ME
              </div>

              <h2>
                A little about
                <br />
                <span>who I am.</span>
              </h2>

              <p>
                I'm a BCA student at SRM University, Delhi-NCR, with an
                interest in Java development, data structures, and AI/ML.
              </p>

              <p>
                I believe in learning by building. Every project helps me
                improve my problem-solving skills and understand technology
                better.
              </p>

              <div className="about-footer">
                <span>BASED IN INDIA</span>
                <span>ALWAYS LEARNING ↗</span>
              </div>
            </div>
          )}

          <div className="projects-card panel" id="projects">
            <div className="section-label">
              <span>02</span> {showAllProjects ? "ALL PROJECTS" : "FEATURED PROJECTS"}
            </div>

            <div className="projects-heading">
              <h2>
                Things I've <span>built.</span>
              </h2>

              <div className="projects-heading-right">
                <span className="project-count">
                  {projects.length} PROJECTS
                </span>

                <button
                  className="all-projects-link"
                  onClick={() => {
                    setShowAllProjects(!showAllProjects);
                    document.getElementById("projects")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }}
                >
                  {showAllProjects ? "Show Featured ↑" : "View All Projects ↗"}
                </button>
              </div>
            </div>

            <div
              className={`projects-grid ${showAllProjects ? "projects-horizontal" : ""
                }`}
            >
              {visibleProjects.map((project) => (
                <article className="project-item" key={project.number}>
                  <div className="project-preview">
                    <span>{project.number}</span>
                    <span className="preview-symbol">{project.symbol}</span>
                    <span className="preview-type">{project.type}</span>
                  </div>

                  <div className="project-info">
                    <h3>{project.name}</h3>

                    {project.tag && (
                      <span className="project-tag">{project.tag}</span>
                    )}

                    <p>{project.description}</p>

                    <div className="tech-stack">
                      {project.tech.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {project.linkLabel} ↗
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="details-grid section-container">
          <div className="education-card panel" id="education">
            <div className="section-label">
              <span>03</span> EDUCATION
            </div>

            <h2>
              My academic <span>journey.</span>
            </h2>

            <div className="timeline">
              <div className="timeline-item">
                <span className="timeline-dot"></span>
                <div>
                  <span className="timeline-date">2024 — 2027</span>
                  <h3>Bachelor of Computer Applications</h3>
                  <p>SRM University, Delhi-NCR</p>
                </div>
                <span className="timeline-tag">PURSUING</span>
              </div>

              <div className="timeline-item">
                <span className="timeline-dot"></span>
                <div>
                  <span className="timeline-date">2023 — 2024</span>
                  <h3>Class XII</h3>
                  <p>Senior Secondary Education</p>
                </div>
                <span className="timeline-score">86%</span>
              </div>

              <div className="timeline-item">
                <span className="timeline-dot"></span>
                <div>
                  <span className="timeline-date">2021 — 2022</span>
                  <h3>Class X</h3>
                  <p>Secondary Education</p>
                </div>
                <span className="timeline-score">94.6%</span>
              </div>
            </div>
          </div>

          <div className="achievement-card panel" id="achievements">
            <div className="section-label">
              <span>04</span> ACHIEVEMENTS
            </div>

            <h2>
              Progress over <span>perfection.</span>
            </h2>

            <div className="achievement-item">
              <div className="achievement-icon">⌘</div>
              <div>
                <h3>Problem Solving</h3>
                <p>Practising Data Structures and Algorithms using Java.</p>
              </div>
            </div>

            <div className="achievement-item">
              <div className="achievement-icon">↗</div>
              <div>
                <h3>Project Building</h3>
                <p>Turning ideas into practical web development projects.</p>
              </div>
            </div>

            <div className="achievement-item">
              <div className="achievement-icon">✦</div>
              <div>
                <h3>Continuous Learning</h3>
                <p>Exploring development tools and improving every day.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section-container" id="contact">
          <div className="contact-card panel">
            <div>
              <div className="section-label">
                <span>05</span> GET IN TOUCH
              </div>

              <h2>
                Let's create
                <br />
                something <span>great.</span>
              </h2>

              <p>
                Have an idea, an opportunity, or just want to connect?
                Choose your preferred way to reach me.
              </p>
            </div>

            <div className="contact-options">
              <a
                href="https://wa.me/919991176141"
                target="_blank"
                rel="noreferrer"
                className="contact-option"
              >
                <span>◉</span> WhatsApp <small>MESSAGE ↗</small>
              </a>
              <a
                href="https://t.me/chiragparjapati99"
                target="_blank"
                rel="noreferrer"
                className="contact-option"
              >
                <span>➤</span> Telegram <small>MESSAGE ↗</small>
              </a>

              <a
                href="mailto:chirag2006kumar@gmail.com"
                className="contact-option"
              >
                <span>✉</span> Email <small>SEND EMAIL ↗</small>
              </a>

              <a
                href="https://meet.google.com/rnv-dhnc-yje"
                target="_blank"
                rel="noreferrer"
                className="contact-option"
              >
                <span>◷</span> Google Meet <small>JOIN MEETING ↗</small>
              </a>

              <a
                href="https://www.linkedin.com/in/chiragrewaliya030306/"
                target="_blank"
                rel="noreferrer"
                className="contact-option"
              >
                <span>in</span> LinkedIn <small>CONNECT ↗</small>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-container">
        <a href="#home" className="logo">
          Chirag<span>.</span>
        </a>

        <p>© 2026 Chirag Rewaliya. Built with curiosity.</p>

        <div className="footer-links">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noreferrer"
            >
              {social.name}
            </a>
          ))}
        </div>

        <a href="#home" className="back-to-top">
          BACK TO TOP ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
