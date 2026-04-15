import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { useState } from 'react'

const skills = {
  programming: ['Python', 'HTML', 'CSS', 'React', 'JavaScript'],
  ai: ['AI', 'ML', 'Deep Learning', 'LLM', 'RAG', 'MCP'],
  data: ['MySQL', 'ClickHouse', 'Git', 'dbt', 'Apache Airflow', 'RESTful APIs'],
}

const experiences = [
  {
    title: 'Auto-Schema - AI-Powered API Schema Generator',
    org: 'Xerago - AI Engineer',
    date: 'Oct 2025 - Mar 2026',
    points: [
      'Built an AI-assisted platform that analyzes React frontend codebases and automatically generates OpenAPI specifications. Developed a Python-based multi-stage code analysis pipeline.',
      'Implemented the developer interface using React, Vite, JavaScript/TypeScript, enabling interactive visualization of generated API schemas through an Auto-API UI.',
      'Utilized GenAI / LLM-assisted code analysis, JSON/YAML processing, and Git-based workflow to automate API schema generation.',
    ],
  },
  {
    title: 'Scalable OLAP Analytics Platform Modernization',
    org: 'Xerago - AI Engineer',
    date: 'Oct 2025 - Mar 2026',
    points: [
      'Led the modernization of a legacy OLAP analytics platform by designing an ELT architecture using Meltano, ClickHouse, and dbt, consolidating 7 heterogeneous data sources.',
      'Engineered incremental, dependency-aware Airflow DAGs achieving a 3x performance improvement (15 to 5 minutes) while ensuring 90% pipeline success rate.',
    ],
  },
]

const projects = [
  {
    title: 'Auto-Schema',
    desc: 'AI-Powered API Schema Generator that analyzes React frontend codebases and automatically generates OpenAPI specifications using a multi-stage Python pipeline.',
    tags: ['React', 'Python', 'TypeScript', 'LLM', 'OpenAPI'],
  },
  {
    title: 'OLAP Analytics Modernization',
    desc: 'Modernized a legacy analytics platform with ELT architecture using Meltano, ClickHouse, and dbt, achieving 3x performance improvement.',
    tags: ['ClickHouse', 'dbt', 'Airflow', 'Meltano', 'Python'],
  },
  {
    title: 'Drowsiness Detection System',
    desc: 'Deep learning model to detect drowsiness in real-time using computer vision techniques, providing timely alerts for enhanced road safety.',
    tags: ['Python', 'Deep Learning', 'OpenCV', 'TensorFlow'],
  },
]

function HomePage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState({ loading: false, message: '', error: false })

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus({ loading: false, message: 'Please fill all fields before sending.', error: true })
      return
    }

    setFormStatus({ loading: true, message: '', error: false })

    try {
      const response = await fetch('https://formsubmit.co/ajax/renugathiru08@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New portfolio message from ${formData.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })

      if (!response.ok) {
        throw new Error('Unable to send form')
      }

      setFormStatus({
        loading: false,
        message: 'Message sent successfully! Please check your inbox.',
        error: false,
      })
      setFormData({ name: '', email: '', message: '' })
    } catch {
      setFormStatus({
        loading: false,
        message: 'Failed to send. Please try again in a moment.',
        error: true,
      })
    }
  }

  return (
    <main className="portfolio-root">
      <div className="site-shell">
        <header className="topbar">
          <a className="brand" href="#home">
            RT.
          </a>
          <nav>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section id="home" className="hero">
          <p className="section-label">HELLO, I&apos;M</p>
          <h1>
            Renuga
            <br />
            Thirumurugan
          </h1>
          <p className="hero-subtitle">AI Engineer | Python Practitioner | Building Production Grade AI Products</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-filled">
              Let&apos;s Work Together
            </a>
            <a href="#projects" className="btn btn-outline">
              View Projects
            </a>
            <a href="/Renuga_Thirumurugan_Resume.pdf" className="btn btn-outline" download>
              Download Resume
            </a>
          </div>
          <div className="social-links" aria-label="Social links">
            <a href="https://www.linkedin.com/in/renugat" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href="https://github.com/Renuthiru" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=renugathiru08@gmail.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Email"
            >
              <FiMail />
            </a>
          </div>
        </section>

        <section id="about" className="panel">
          <p className="section-label">ABOUT ME</p>
          <h2>
            Turning Data Into <span>Intelligence</span>
          </h2>
          <div className="about-grid">
            <div className="about-left">
              <p>
                Aspiring AI Engineer with hands-on experience in artificial intelligence, machine learning concepts, and
                data-driven application development. Proficient in Python, SQL, and AI/ML frameworks.
              </p>
              <p>
                Currently exploring Generative AI technologies including LLMs, Retrieval-Augmented Generation (RAG), AI
                agents, and AI automation systems through self-driven projects.
              </p>
              <p>
                Passionate about developing scalable AI solutions that solve real-world problems while continuously
                learning emerging AI technologies.
              </p>
              <div className="about-stats">
                <div>
                  <h3>8.5</h3>
                  <p>CGPA</p>
                </div>
                <div>
                  <h3>3+</h3>
                  <p>Projects</p>
                </div>
                <div>
                  <h3>3</h3>
                  <p>Certifications</p>
                </div>
              </div>
            </div>
            <div className="about-card">
              <h3>Education</h3>
              <div className="timeline-item">
                <p>2020 - 2024</p>
                <h4>B.E - Computer Science & Engineering</h4>
                <small>University College of Engineering, Villupuram</small>
                <p className="accent">CGPA: 8.5</p>
              </div>
              <h3>Certifications</h3>
              <ul>
                <li>Deloitte (via Forage) - Data Analytics Job Simulation</li>
                <li>Besant Technologies - Python Programming</li>
                <li>Great Learning - MS Excel</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="panel">
          <p className="section-label">SKILLS</p>
          <h2>
            My <span>Tech Stack</span>
          </h2>
          <div className="cards-3">
            <article className="info-card">
              <h3>Programming & Web</h3>
              <div className="chips">
                {skills.programming.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{ y: -6, scale: 1.08, rotateX: 8, rotateY: -8 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </article>
            <article className="info-card">
              <h3>AI / ML & Frameworks</h3>
              <div className="chips">
                {skills.ai.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{ y: -6, scale: 1.08, rotateX: 8, rotateY: -8 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </article>
            <article className="info-card">
              <h3>Data & Tools</h3>
              <div className="chips">
                {skills.data.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{ y: -6, scale: 1.08, rotateX: 8, rotateY: -8 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section id="experience" className="panel">
          <p className="section-label">EXPERIENCE</p>
          <h2>
            Work <span>Experience</span>
          </h2>
          <div className="experience-list">
            {experiences.map((item) => (
              <motion.article
                className="exp-card"
                key={item.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="exp-head">
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.org}</p>
                  </div>
                  <p className="accent">{item.date}</p>
                </div>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="panel">
          <p className="section-label">PROJECTS</p>
          <h2>
            Featured <span>Work</span>
          </h2>
          <div className="cards-3">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="bolt">⚡</div>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="chips">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="panel contact-panel">
          <p className="section-label">CONTACT</p>
          <h2>
            Let&apos;s <span>Connect</span>
          </h2>
          <p className="contact-subtitle">Have a project in mind? Let&apos;s build something great together.</p>
          <form className="contact-card" onSubmit={handleSubmit}>
            <div className="row">
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  required
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  required
                />
              </label>
            </div>
            <label>
              Message
              <textarea
                rows="6"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell me about your project..."
                required
              />
            </label>
            <button type="submit" disabled={formStatus.loading}>
              {formStatus.loading ? 'Sending...' : 'Send Message'}
            </button>
            {formStatus.message ? (
              <p className={`form-status ${formStatus.error ? 'error' : 'success'}`}>{formStatus.message}</p>
            ) : null}
          </form>
        </section>
      </div>
    </main>
  )
}

export default HomePage
