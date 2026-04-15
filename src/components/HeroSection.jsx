import { motion } from 'framer-motion'
import SceneCanvas from './SceneCanvas'
import { profile } from '../data/portfolioData'

function HeroSection() {
  return (
    <section id="home" className="hero-section section">
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
      >
        <p className="chip">Open to AI Engineering Roles</p>
        <h1>{profile.name}</h1>
        <h2>{profile.role}</h2>
        <p>{profile.tagline}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn primary">
            Explore Projects
          </a>
          <a href="#contact" className="btn ghost">
            Let&apos;s Connect
          </a>
        </div>
      </motion.div>
      <SceneCanvas />
    </section>
  )
}

export default HeroSection
