import { useEffect, useRef } from 'react'

// Colored glows and a field of stars painted on a canvas behind the whole page
const GLOWS = [['#0e7490', 0.2, 0.3], ['#ea580c', 0.8, 0.6], ['#1e3a8a', 0.45, 0.9]]

export default function SkyCanvas({ dark }) {
  const canvasRef = useRef(null)
  const stars = useRef(Array.from({ length: 220 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() })))

  useEffect(() => {
    const canvas = canvasRef.current
    const g = canvas.getContext('2d')

    const paint = () => {
      const w = (canvas.width = innerWidth)
      const h = (canvas.height = innerHeight)
      GLOWS.forEach(([color, ax, ay], i) => {
        const cx = w * ax + Math.sin(i * 2) * w * 0.12
        const cy = h * ay + Math.cos(i) * h * 0.12
        const glow = g.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.6)
        glow.addColorStop(0, color + (dark ? '99' : '44'))
        glow.addColorStop(1, color + '00')
        g.fillStyle = glow
        g.fillRect(0, 0, w, h)
      })
      g.fillStyle = dark ? '#fff' : '#0e6f7c'
      stars.current.forEach(({ x, y, z }) => {
        const depth = 1 - ((1 - z) % 1) * 0.95
        g.globalAlpha = 1 - depth * 0.8
        g.beginPath()
        g.arc(w / 2 + (x / depth) * w * 0.3, h / 2 + (y / depth) * h * 0.3, (1 - depth) * 2.5 + 0.3, 0, 7)
        g.fill()
      })
      g.globalAlpha = 1
    }

    paint()
    addEventListener('resize', paint)
    return () => removeEventListener('resize', paint)
  }, [dark]) // repaint whenever the theme changes

  return <canvas id="sky" ref={canvasRef} aria-hidden="true" />
}
