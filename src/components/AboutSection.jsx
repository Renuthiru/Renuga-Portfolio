import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { about, profile } from '../data/portfolioData'
import SectionTitle from './SectionTitle'
import { sectionReveal } from '../animations/motionVariants'

function AboutSection() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const style = useMemo(
    () => ({ transform: `perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }),
    [tilt],
  )

  const onMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientY - rect.top) / rect.height - 0.5) * -10
    const y = ((event.clientX - rect.left) / rect.width - 0.5) * 10
    setTilt({ x, y })
  }

  return (
    <motion.section
      id="about"
      className="section about-section"
      variants={sectionReveal}
      initial="hidden"
      whileInView="show"
      viewport={{ amount: 0.25, once: true }}
    >
      <SectionTitle title="About Me" subtitle="Who I Am" />
      <div className="about-grid">
        <div>
          <p>{about.intro}</p>
          <p>{about.passion}</p>
          <p>{about.goals}</p>
        </div>
        <div
          className="about-avatar"
          style={style}
          onMouseMove={onMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          <div>
            <h3>{profile.name}</h3>
            <p>{profile.role}</p>
            <p>{profile.location}</p>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default AboutSection
