import { useEffect } from 'react'

function CustomCursor() {
  useEffect(() => {
    if (window.matchMedia('(max-width: 1024px)').matches) return undefined

    const cursor = document.createElement('div')
    cursor.className = 'custom-cursor'
    document.body.appendChild(cursor)

    const moveCursor = (event) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
    }

    window.addEventListener('mousemove', moveCursor)
    return () => {
      window.removeEventListener('mousemove', moveCursor)
      cursor.remove()
    }
  }, [])

  return null
}

export default CustomCursor
