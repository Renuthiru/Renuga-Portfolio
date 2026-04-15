import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { projects } from '../data/portfolioData'
import { cardReveal, staggerContainer } from '../animations/motionVariants'

function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <SectionTitle title="Featured Projects" subtitle="Selected Work" />
      <motion.div
        className="projects-grid"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.2, once: true }}
      >
        {projects.map((project) => (
          <motion.article
            key={project.title}
            className="glass-card project-card"
            variants={cardReveal}
            whileHover={{ scale: 1.015, rotateX: 2, rotateY: -2 }}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tag-list">
              {project.techStack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <div className="card-actions">
              <a href={project.liveDemo} target="_blank" rel="noreferrer">
                Live Demo
              </a>
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}

export default ProjectsSection
