import { motion } from 'framer-motion'

const navItems = ['home', 'about', 'skills', 'projects', 'articles', 'resume', 'contact']

function Navbar() {
  return (
    <motion.header
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <a href="#home" className="brand">
        RT
      </a>
      <nav>
        {navItems.map((item) => (
          <a key={item} href={`#${item}`}>
            {item}
          </a>
        ))}
      </nav>
    </motion.header>
  )
}

export default Navbar
