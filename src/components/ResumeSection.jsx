import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { profile } from '../data/portfolioData'

function ResumeSection() {
  return (
    <section id="resume" className="section">
      <SectionTitle title="Resume" subtitle="Career Snapshot" />
      <motion.div className="resume-card glass-card" whileHover={{ scale: 1.02 }}>
        <p>Download my latest resume with detailed experience, education, and certifications.</p>
        <a className="btn primary pulse" href={profile.resumeLink} download>
          Download Resume
        </a>
      </motion.div>
    </section>
  )
}

export default ResumeSection
