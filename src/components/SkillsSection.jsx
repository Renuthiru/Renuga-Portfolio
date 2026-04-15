import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { skills } from '../data/portfolioData'
import { cardReveal, staggerContainer } from '../animations/motionVariants'

function SkillsSection() {
  return (
    <section id="skills" className="section">
      <SectionTitle title="Skills & Expertise" subtitle="What I Build With" />
      <motion.div
        className="skills-grid"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.25, once: true }}
      >
        {skills.map((group) => (
          <motion.article key={group.category} className="glass-card" variants={cardReveal} whileHover={{ y: -6, scale: 1.02 }}>
            <h3>{group.category}</h3>
            <div className="tag-list">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}

export default SkillsSection
