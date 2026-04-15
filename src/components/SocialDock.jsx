import { FiGithub, FiLinkedin } from 'react-icons/fi'

function SocialDock({ socialLinks }) {
  return (
    <aside className="social-dock">
      <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <FiLinkedin />
      </a>
      <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <FiGithub />
      </a>
    </aside>
  )
}

export default SocialDock
