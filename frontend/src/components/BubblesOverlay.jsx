import { useMemo } from 'react'

export function BubblesOverlay({ count = 20, className = '' }) {
  // Generate stable deterministic bubble properties
  const bubbles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const left = (i * (100 / count) + ((i * 17) % 15)) % 96 + 2
      const size = 8 + ((i * 13) % 24) // 8px to 32px
      const duration = 6 + ((i * 7) % 8) // 6s to 14s
      const delay = (i * 0.7) % 6 // 0s to 6s
      const depth = (i % 3) + 1 // 1, 2, or 3
      const drift = ((i * 11) % 40) - 20 // -20px to +20px

      return {
        id: i,
        left: `${left}%`,
        size: `${size}px`,
        duration: `${duration}s`,
        delay: `-${delay}s`,
        drift: `${drift}px`,
        depth,
        opacity: depth === 1 ? 0.35 : depth === 2 ? 0.55 : 0.75,
        filter: depth === 1 ? 'blur(2px)' : depth === 2 ? 'blur(0.8px)' : 'none',
      }
    })
  }, [count])

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden z-10 ${className}`}
    >
      {bubbles.map((b) => (
        <span
          key={b.id}
          className="bubble-particle absolute rounded-full border border-white/60 bg-white/20 shadow-[inset_0_2px_4px_rgba(255,255,255,0.7)]"
          style={{
            left: b.left,
            bottom: '-40px',
            width: b.size,
            height: b.size,
            opacity: b.opacity,
            filter: b.filter,
            animation: `bubble-rise ${b.duration} ease-in-out infinite`,
            animationDelay: b.delay,
            '--drift': b.drift,
          }}
        />
      ))}
    </div>
  )
}
