import { useEffect, useRef } from 'react'

export function FishCursor() {
  const fishRef = useRef(null)

  useEffect(() => {
    const el = fishRef.current
    if (!el) return

    // Check if user prefers reduced motion or lacks fine pointer
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return
    }

    const waterTargets = Array.from(document.querySelectorAll('[data-water-env]'))
    if (!waterTargets.length) return

    let isActive = false
    let isIdle = false
    let idleTimer = null
    let animFrame = null
    let startTime = performance.now()
    let idleStart = 0

    // Coordinates
    let mouseX = window.innerWidth * 0.5
    let mouseY = window.innerHeight * 0.5
    let targetX = mouseX
    let targetY = mouseY
    let currentX = targetX
    let currentY = targetY
    let idleAnchorX = mouseX
    let idleAnchorY = mouseY

    // Rotation & velocity
    let velX = 0
    let velY = 0
    let rotation = 0

    const lerp = (a, b, t) => a + (b - a) * t
    const lerpFactor = 0.16

    const getBounds = () => {
      let minX = Infinity
      let minY = Infinity
      let maxX = -Infinity
      let maxY = -Infinity

      for (const t of waterTargets) {
        const rect = t.getBoundingClientRect()
        if (rect.width <= 0 || rect.height <= 0) continue
        minX = Math.min(minX, rect.left)
        minY = Math.min(minY, rect.top)
        maxX = Math.max(maxX, rect.right)
        maxY = Math.max(maxY, rect.bottom)
      }

      if (Number.isFinite(minX)) {
        return {
          left: Math.max(48, minX + 48),
          top: Math.max(48, minY + 48),
          right: Math.min(window.innerWidth - 48, maxX - 48),
          bottom: Math.min(window.innerHeight - 48, maxY - 48),
        }
      }
      return {
        left: 48,
        top: 48,
        right: window.innerWidth - 48,
        bottom: window.innerHeight - 48,
      }
    }

    const clamp = (val, min, max) => Math.min(max, Math.max(min, val))

    const clearIdle = () => {
      if (idleTimer !== null) {
        window.clearTimeout(idleTimer)
        idleTimer = null
      }
    }

    const resetIdleTimer = () => {
      clearIdle()
      if (isActive) {
        idleTimer = window.setTimeout(() => {
          isIdle = true
          idleStart = performance.now()
          const b = getBounds()
          idleAnchorX = clamp(mouseX, b.left + 80, b.right - 80)
          idleAnchorY = clamp(mouseY, b.top + 60, b.bottom - 60)
        }, 1800)
      }
    }

    const wakeFromIdle = () => {
      if (isIdle) {
        isIdle = false
        targetX = mouseX
        targetY = mouseY
      }
      resetIdleTimer()
    }

    const updateLoop = (now) => {
      const elapsed = now - startTime
      const b = getBounds()

      // Idle roaming / Lissajous swimming motion when mouse rests
      if (isIdle && isActive) {
        const idleSec = (now - idleStart) / 1000
        const spanX = Math.max(40, (b.right - b.left) * 0.28)
        const spanY = Math.max(30, (b.bottom - b.top) * 0.22)
        const wanderX =
          idleAnchorX +
          Math.sin(idleSec * 0.55) * spanX +
          Math.sin(idleSec * 1.1) * (spanX * 0.22)
        const wanderY =
          idleAnchorY +
          Math.cos(idleSec * 0.75) * spanY +
          Math.sin(idleSec * 1.35) * (spanY * 0.28)

        targetX = clamp(wanderX, b.left, b.right)
        targetY = clamp(wanderY, b.top, b.bottom)
      }

      // Smooth fish tail spring
      const dx = targetX - currentX
      const dy = targetY - currentY
      const dist = Math.hypot(dx, dy)
      const lead = Math.min(dist, 220) * 0.18
      const angle = elapsed * 0.004

      const lookX = targetX + Math.cos(angle) * lead * (dy / (dist + 40))
      const lookY = targetY + Math.sin(angle * 1.35) * lead * (dx / (dist + 40))

      const nextX = lerp(currentX, lookX, lerpFactor)
      const nextY = lerp(currentY, lookY, lerpFactor)

      velX = nextX - currentX
      velY = nextY - currentY
      currentX = nextX
      currentY = nextY

      // Turn towards movement angle
      if (Math.hypot(velX, velY) > 0.05) {
        let targetAngle = (Math.atan2(velY, velX) * 180) / Math.PI - rotation
        while (targetAngle > 180) targetAngle -= 360
        while (targetAngle < -180) targetAngle += 360
        rotation += targetAngle * 0.16
      }

      // Wiggle tail undulation
      const wiggle = Math.sin(elapsed * 0.0022 * Math.PI * 2) * 8

      // Determine if fish is swimming toward the left so we flip vertically and it never swims upside-down
      const isFacingLeft = Math.cos((rotation * Math.PI) / 180) < 0
      const scaleY = isFacingLeft ? -1 : 1

      el.style.transform = `translate3d(${currentX}px, ${
        currentY + wiggle
      }px, 0) translate(-50%, -50%) rotate(${rotation}deg) scaleY(${scaleY})`

      animFrame = requestAnimationFrame(updateLoop)
    }

    const setFishActive = (active, x, y) => {
      isActive = active
      el.classList.toggle('is-active', active)

      if (active) {
        if (typeof x === 'number' && typeof y === 'number') {
          mouseX = x
          mouseY = y
          targetX = x
          targetY = y
          currentX = x
          currentY = y
        }
        isIdle = false
        if (!animFrame) {
          startTime = performance.now()
          animFrame = requestAnimationFrame(updateLoop)
        }
        resetIdleTimer()
      } else {
        clearIdle()
        isIdle = false
        window.setTimeout(() => {
          if (!isActive && animFrame) {
            cancelAnimationFrame(animFrame)
            animFrame = null
          }
        }, 420)
      }
    }

    const onPointerMove = (e) => {
      if (isActive) {
        mouseX = e.clientX
        mouseY = e.clientY
        wakeFromIdle()
        if (!isIdle) {
          targetX = mouseX
          targetY = mouseY
        }
      }
    }

    const onPointerEnter = (e) => {
      setFishActive(true, e.clientX, e.clientY)
    }

    const onPointerLeave = () => {
      setFishActive(false)
    }

    waterTargets.forEach((target) => {
      target.addEventListener('pointerenter', onPointerEnter)
      target.addEventListener('pointerleave', onPointerLeave)
      target.addEventListener('pointermove', onPointerMove)
    })

    return () => {
      clearIdle()
      if (animFrame) cancelAnimationFrame(animFrame)
      waterTargets.forEach((target) => {
        target.removeEventListener('pointerenter', onPointerEnter)
        target.removeEventListener('pointerleave', onPointerLeave)
        target.removeEventListener('pointermove', onPointerMove)
      })
    }
  }, [])

  return (
    <img
      ref={fishRef}
      data-fish-cursor
      src="/hackcanada/swim-fish.webp"
      alt=""
      width="96"
      height="48"
      draggable="false"
      aria-hidden="true"
      className="fish-cursor"
    />
  )
}
