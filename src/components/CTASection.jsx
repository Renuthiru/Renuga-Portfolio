import { motion } from 'framer-motion'

function CTASection() {
  return (
    <section className="section cta-section">
      <motion.div
        className="glass-card cta-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.25, once: true }}
      >
        <h2>Let&apos;s build something extraordinary together.</h2>
        <p>I love collaborating on AI, automation, and product engineering projects that matter.</p>
        <a href="#contact" className="btn primary">
          Hire Me
        </a>
      </motion.div>
    </section>
  )
}

export default CTASection
