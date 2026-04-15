import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import { articles } from '../data/portfolioData'
import { cardReveal, staggerContainer } from '../animations/motionVariants'

function ArticlesSection() {
  return (
    <section id="articles" className="section">
      <SectionTitle title="Featured Articles" subtitle="Thought Leadership" />
      <motion.div
        className="article-grid"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.2, once: true }}
      >
        {articles.map((article) => (
          <motion.article key={article.title} className="glass-card" variants={cardReveal}>
            <h3>{article.title}</h3>
            <p>{article.description}</p>
            <a href={article.link} target="_blank" rel="noreferrer">
              Read Article
            </a>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}

export default ArticlesSection
