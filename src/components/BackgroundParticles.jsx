import { useEffect, useRef } from 'react'

function BackgroundParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    let frameId

    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    setCanvasSize()
    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.8,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
    }))

    const pointer = { x: canvas.width / 2, y: canvas.height / 2 }
    const onMouseMove = (event) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
    }

    const animate = () => {
      context.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        const dx = pointer.x - particle.x
        const dy = pointer.y - particle.y
        const distance = Math.hypot(dx, dy)
        if (distance < 150) {
          particle.x -= (dx / distance) * 0.6
          particle.y -= (dy / distance) * 0.6
        }

        particle.x += particle.vx
        particle.y += particle.vy
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        context.beginPath()
        context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2)
        context.fillStyle = 'rgba(99, 102, 241, 0.55)'
        context.fill()
      })

      frameId = requestAnimationFrame(animate)
    }

    animate()
    window.addEventListener('resize', setCanvasSize)
    window.addEventListener('mousemove', onMouseMove)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', setCanvasSize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="particle-canvas" />
}

export default BackgroundParticles
