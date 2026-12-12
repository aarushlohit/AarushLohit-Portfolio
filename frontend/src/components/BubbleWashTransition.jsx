import { useEffect, useRef } from 'react'

function createRng(seed) {
  let s = seed | 0
  return () => {
    s = (s + 1831565813) | 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function generateBubbles(count, seed, { sizeMin, sizeMid, sizeMax, mobileEvery = 2 }) {
  const rand = createRng(seed)
  const list = []
  for (let i = 0; i < count; i++) {
    const r = rand()
    const col = i % 7
    const x = Math.max(2, Math.min(98, +(4 + col * 13.7 + rand() * 12).toFixed(1)))
    const center = x >= 32 && x <= 78
    const size = Math.round(
      center
        ? sizeMin + rand() * (sizeMid - sizeMin) * 0.6
        : r < 0.55
          ? sizeMin + rand() * (sizeMid - sizeMin)
          : r < 0.88
            ? sizeMid + rand() * (sizeMax - sizeMid) * 0.6
            : sizeMax * 0.6 + rand() * sizeMax * 0.4
    )
    const p = (i / Math.max(1, count - 1)) ** 0.5
    const start = +Math.max(0.02, Math.min(0.62, 0.02 + p * 0.55 + (rand() - 0.5) * 0.1)).toFixed(3)
    const maxDur = Math.max(0.28, 0.98 - start)
    const dur = +Math.min(maxDur, 0.4 + rand() * 0.35).toFixed(3)
    const isSmall = size <= sizeMid
    const depth = center ? 1 : isSmall ? 1 + Math.round(rand()) : rand() < 0.5 ? 2 : 3
    const tier = isSmall ? (i % mobileEvery === 0 ? 1 : 2) : rand() < 0.5 ? 2 : 3
    list.push({
      x,
      size,
      start,
      dur,
      drift: +((rand() * 20 + 6) * (rand() < 0.5 ? -1 : 1)).toFixed(1),
      rot: +((rand() * 10 + 4) * (rand() < 0.5 ? -1 : 1)).toFixed(1),
      phase: +(rand() * 3).toFixed(2),
      depth,
      tier,
      foam: !isSmall,
    })
  }
  return list
}

const BUBBLES = [
  ...generateBubbles(18, 723731, { sizeMin: 100, sizeMid: 160, sizeMax: 220, mobileEvery: 2 }),
  ...generateBubbles(68, 6221086, { sizeMin: 50, sizeMid: 90, sizeMax: 150, mobileEvery: 2 }),
]

const DEPTH_OPACITY = [0, 0.55, 0.85, 1.0]
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const easeBubble = (t) => 0.25 * t + 0.75 * (0.5 - 0.5 * Math.cos(Math.PI * t))

export function BubbleWashTransition({ anchorSelector = '#undersea', span = 1.8 }) {
  const rootRef = useRef(null)
  const veilRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const veil = veilRef.current
    const anchor = document.querySelector(anchorSelector)
    if (!root || !veil || !anchor) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nodes = Array.from(root.querySelectorAll('.bubble-wash__b'))
    let activeItems = []
    let scale = 1
    let viewW = 0
    let viewH = 0
    let anchorTop = 0

    const layout = () => {
      if (window.innerWidth <= 0 || window.innerHeight <= 0 || !nodes.length) return false
      viewW = window.innerWidth
      viewH = window.innerHeight
      anchorTop = anchor.getBoundingClientRect().top + window.scrollY
      const maxTier = viewW < 640 ? 1 : viewW < 1024 ? 2 : 3
      const baseScale = viewW < 640 ? 0.62 : viewW < 1024 ? 0.8 : 1
      scale = baseScale * Math.max(0.6, Math.min(1.1, viewH / 900))
      activeItems = []

      BUBBLES.forEach((cfg, idx) => {
        const el = nodes[idx]
        if (!el) return
        if (cfg.tier > maxTier) {
          el.style.display = 'none'
          return
        }
        const sz = Math.round(cfg.size * scale)
        el.style.display = ''
        el.style.width = `${sz}px`
        el.style.height = `${sz}px`
        el.style.left = `${cfg.x}%`
        el.style.marginLeft = `${-sz / 2}px`
        activeItems.push({ el, cfg, wasVisible: false })
      })
      return true
    }

    let isHidden = false
    let observing = false
    let rafId = 0

    const tick = (now) => {
      if (window.innerWidth !== viewW || window.innerHeight !== viewH) layout()
      const h = window.innerHeight
      const effectiveSpan = h * (window.innerWidth < 640 ? span * 0.85 : span)
      const progress =
        effectiveSpan > 0
          ? clamp01((window.scrollY + h * 0.15 - (anchorTop - effectiveSpan)) / effectiveSpan)
          : 0

      const outside = progress <= 0.001 || progress >= 0.999
      if (!outside || !isHidden) {
        isHidden = outside
        if (outside) {
          root.style.opacity = '0'
        } else if (reducedMotion) {
          const s = Math.sin(Math.PI * progress)
          root.style.opacity = String(s * 0.6)
          veil.style.opacity = String(s * 0.14)
        } else {
          root.style.opacity = '1'
          veil.style.opacity = (Math.sin(Math.PI * progress) ** 2 * 0.2).toFixed(3)

          for (const item of activeItems) {
            const { el, cfg } = item
            const localP = (progress - cfg.start) / cfg.dur
            if (!(localP > 0 && localP < 1)) {
              if (item.wasVisible) {
                el.style.opacity = '0'
                el.classList.remove('bw-live')
                item.wasVisible = false
              }
              continue
            }
            if (!item.wasVisible) {
              el.classList.add('bw-live')
              item.wasVisible = true
            }

            const eased = easeBubble(localP)
            const sz = cfg.size * scale
            const startY = h + sz * 0.5
            const endY = -(sz + h * 0.06)
            const y = startY + (endY - startY) * eased
            const topFade = clamp01(y / (h * 0.32))
            const opacity =
              clamp01(Math.min(localP / 0.1, 1) * Math.min((1 - localP) / 0.14, 1)) *
              DEPTH_OPACITY[cfg.depth] *
              (topFade * topFade)

            const dx = Math.sin(localP * Math.PI * 1.15 + cfg.phase) * cfg.drift
            const rot = cfg.rot * eased
            const pop = 1 + 0.05 * Math.sin(Math.PI * localP)

            const amp = 0.7 + 0.15 * cfg.depth
            const wobX = Math.sin(now / 2600 + cfg.phase * 2) * 6 * amp
            const wobY = Math.sin(now / 3100 + cfg.phase * 1.7) * 4 * amp
            const wobR = Math.sin(now / 4200 + cfg.phase) * 1.6 * amp
            const wobS = 1 + 0.012 * Math.sin(now / 2900 + cfg.phase * 1.3)

            el.style.opacity = opacity.toFixed(3)
            el.style.transform = `translate3d(${(dx + wobX).toFixed(1)}px, ${(y + wobY).toFixed(1)}px, 0) rotate(${(rot + wobR).toFixed(2)}deg) scale(${(pop * wobS).toFixed(3)})`
          }
        }
      }

      if (observing) {
        rafId = requestAnimationFrame(tick)
      } else {
        rafId = 0
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        observing = entry.isIntersecting
        if (observing && !rafId) {
          layout()
          rafId = requestAnimationFrame(tick)
        }
      },
      { rootMargin: '0px 0px 150% 0px' }
    )

    observer.observe(anchor)
    window.addEventListener('resize', layout)
    window.addEventListener('load', layout, { once: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', layout)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [anchorSelector, span])

  return (
    <div ref={rootRef} className="bubble-wash" aria-hidden="true">
      <div ref={veilRef} className="bubble-wash__veil" />
      {BUBBLES.map((b, i) => (
        <div
          key={i}
          className="bubble-wash__b"
          data-depth={String(b.depth)}
          {...(b.foam ? { 'data-foam': '' } : {})}
        >
          <img src="/hackcanada/bubble1.webp" alt="" decoding="async" />
        </div>
      ))}
    </div>
  )
}
