import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion'
import { aboutHighlights, site } from '../data/content.js'

const HIGHLIGHT_ART = [
  {
    icon: '/hackcanada/conch.webp',
    pin: '🐚',
    tilt: '-rotate-1',
    bg: 'bg-[#fff6e3]/90 border-[#d6b384]',
    tag: 'Security Research',
  },
  {
    icon: '/hackcanada/judge-starfish.webp',
    pin: '⭐',
    tilt: 'rotate-1',
    bg: 'bg-[#fef2dc]/90 border-[#cfa978]',
    tag: 'Engineering Stack',
  },
  {
    icon: '/hackcanada/clam.webp',
    pin: '🦪',
    tilt: '-rotate-1',
    bg: 'bg-[#fff8ea]/90 border-[#d6b384]',
    tag: 'Responsible Disclosure',
  },
]

const TRAIL_STEPS = [
  { top: '6%', left: '44%', rot: 14, at: 0.12 },
  { top: '16%', left: '48%', rot: 22, at: 0.22 },
  { top: '28%', left: '50%', rot: -8, at: 0.34 },
  { top: '42%', left: '45%', rot: -18, at: 0.46 },
  { top: '56%', left: '42%', rot: 12, at: 0.58 },
  { top: '70%', left: '47%', rot: 24, at: 0.7 },
  { top: '82%', left: '44%', rot: -6, at: 0.82 },
]

function TrailFootprint({ step, scrollYProgress }) {
  const opacity = useTransform(
    scrollYProgress,
    [Math.max(0, step.at - 0.06), step.at],
    [0, 0.78]
  )
  return (
    <motion.img
      src="/hackcanada/footsteps-detailed.Ba2KagYq.webp"
      alt=""
      aria-hidden="true"
      style={{
        top: step.top,
        left: step.left,
        opacity,
        transform: `translate(-50%, -50%) rotate(${step.rot}deg)`,
      }}
      className="pointer-events-none absolute w-16 sm:w-24 z-10 select-none"
    />
  )
}

export function AboutSandSection() {
  const sectionRef = useRef(null)
  const [beaverFrame, setBeaverFrame] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Full-section S-curve sand crawl for the beaver whenever scrolling through sand
  const beaverTop = useTransform(
    scrollYProgress,
    [0.06, 0.22, 0.38, 0.54, 0.7, 0.88],
    ['2%', '16%', '34%', '52%', '70%', '86%']
  )
  const beaverLeft = useTransform(
    scrollYProgress,
    [0.06, 0.22, 0.38, 0.54, 0.7, 0.88],
    ['42%', '49%', '51%', '43%', '48%', '41%']
  )
  const beaverRot = useTransform(
    scrollYProgress,
    [0.06, 0.14, 0.22, 0.3, 0.38, 0.46, 0.54, 0.62, 0.7, 0.78, 0.88],
    [12, -8, 18, -6, 14, -14, -18, 10, 22, -10, 12]
  )

  // Scroll-driven Crab scuttling across the lower sand
  const crabX = useTransform(scrollYProgress, [0.45, 0.92], [-40, 480])
  const crabY = useTransform(scrollYProgress, [0.45, 0.68, 0.92], [0, -20, 8])
  const crabRot = useTransform(
    scrollYProgress,
    [0.45, 0.55, 0.65, 0.75, 0.85, 0.92],
    [-10, 10, -10, 10, -8, 8]
  )

  // Scroll-driven Polaroid gentle entrance glide
  const photoY = useTransform(scrollYProgress, [0.1, 0.45], [50, 0])
  const photoRot = useTransform(scrollYProgress, [0.1, 0.45], [-6, -2])

  // Cycle 3 walk frames rapidly as the user scrolls through the sand
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const frame = Math.floor(latest * 90) % 3
    setBeaverFrame((prev) => (prev !== frame ? frame : prev))
  })

  const beaverSprites = [
    '/hackcanada/chip-walk-r1.DTnyEdkW.webp',
    '/hackcanada/chip-walk-r2.B01L6lFW.webp',
    '/hackcanada/chip-walk-id1.vxN7ExrW.webp',
  ]

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative isolate z-10 -mt-[clamp(5rem,24vw,31rem)] h-auto w-full overflow-x-clip"
      style={{
        backgroundImage: `url('/hackcanada/sand background.i0bKEMSM.webp')`,
        backgroundSize: '100% auto',
        backgroundRepeat: 'repeat-y',
      }}
    >
      {/* 1. Sand Background Header Art to ensure perfect seamless overlap with Hero ocean waves */}
      <img
        src="/hackcanada/sand background.i0bKEMSM.webp"
        alt="Sand Background"
        className="block h-auto w-full select-none pointer-events-none"
      />

      {/* 2. Content Container Over Sand */}
      <div className="absolute inset-x-0 top-[clamp(5rem,24vw,31rem)] h-[calc(100%-clamp(5rem,24vw,31rem))] px-6 sm:px-12 flex flex-col justify-between pb-10">
        {/* Progressive Footprint Trail Revealed as Beaver Crawls */}
        {TRAIL_STEPS.map((step, i) => (
          <TrailFootprint
            key={i}
            step={step}
            scrollYProgress={scrollYProgress}
          />
        ))}

        {/* Scroll-Driven Crawling Beaver Across the Entire Sand Section */}
        <motion.div
          style={{
            top: beaverTop,
            left: beaverLeft,
            rotate: beaverRot,
          }}
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.8}
          dragTransition={{ bounceStiffness: 450, bounceDamping: 20 }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 1.25, cursor: 'grabbing' }}
          className="absolute z-30 -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing select-none"
          title="I crawl through the sand as you scroll — or drag me!"
        >
          <img
            src={beaverSprites[beaverFrame]}
            alt="Crawling beaver on sand"
            className="w-20 sm:w-28 pointer-events-none drop-shadow-[0_10px_14px_rgba(70,35,10,0.32)]"
          />
        </motion.div>

        {/* Moving Water Graphic along right edge */}
        <div className="pointer-events-none absolute -right-[2%] top-[8%] z-10 h-[85%] w-auto opacity-75">
          <img
            src="/hackcanada/a59fec365073452500ec60f4d557c55b9319d909.webp"
            alt=""
            className="h-full w-auto object-contain"
          />
        </div>

        {/* About Main Layout */}
        <div className="mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-10 sm:pt-16">
          {/* Left Column: Story & Creative Coastal Art Highlights */}
          <article className="lg:col-span-7 text-[#87562B] z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#faecd6] border-2 border-[#d9ba96] font-display text-xs font-bold uppercase tracking-wider text-[#634220] shadow-sm mb-4">
              <span>🦫</span>
              <span>About the Researcher</span>
            </div>

            <h2
              className="font-display text-5xl sm:text-7xl font-normal leading-none text-[#87562B] mb-6"
              style={{
                textShadow: '0 3px 2px rgba(86,45,20,0.2)',
              }}
            >
              Aarush Lohit
            </h2>

            <div className="font-display space-y-4 text-xl sm:text-2xl text-[#8d6239] leading-snug">
              <p>
                Computer Science cybersecurity student focused on web application
                security, responsible vulnerability disclosure (100+ standalone findings),
                practical security tooling, and published speculative literature.
              </p>
              <p>
                All research is conducted independently with strict zero-disruption ethical
                guidelines, coordinating with CERT-In and organizational security response
                teams to protect critical digital infrastructure.
              </p>
            </div>

            {/* Creative Coastal Art Notes */}
            <div className="mt-8 space-y-4">
              {aboutHighlights.map((h, idx) => {
                const art = HIGHLIGHT_ART[idx % HIGHLIGHT_ART.length]
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    whileHover={{ scale: 1.02, rotate: 0 }}
                    className={`relative rounded-[1.5rem] border-2 border-dashed p-4 sm:p-5 flex items-center gap-4 shadow-[0_8px_18px_rgba(95,55,20,0.14)] backdrop-blur-sm ${art.bg} ${art.tilt}`}
                  >
                    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#f5e3c3] border-2 border-[#d5b07c] shadow-inner">
                      <img
                        src={art.icon}
                        alt=""
                        className="h-10 w-10 object-contain drop-shadow-sm pointer-events-none"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="font-display text-[11px] font-bold uppercase tracking-wider text-[#9c622b]">
                        {art.pin} {art.tag}
                      </span>
                      <p className="font-display text-base sm:text-lg font-medium text-[#4d331b] leading-snug mt-0.5">
                        {h.text}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </article>

          {/* Right Column: Full-Color Researcher Polaroid with Beach Props */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center z-20 lg:pt-8">
            <motion.div
              style={{ y: photoY, rotate: photoRot }}
              drag
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.8}
              dragTransition={{ bounceStiffness: 400, bounceDamping: 25 }}
              whileHover={{ scale: 1.05, rotate: 0 }}
              whileTap={{ scale: 1.12, cursor: 'grabbing' }}
              className="relative cursor-grab active:cursor-grabbing select-none drop-shadow-[0_20px_28px_rgba(70,35,15,0.28)]"
              title="Drag my photo around!"
            >
              <img
                src="/hackcanada/judge-starfish.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 -left-6 w-14 sm:w-16 z-20 -rotate-12 drop-shadow-md"
              />
              <img
                src="/hackcanada/conch.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-5 -right-5 w-14 sm:w-16 z-20 rotate-12 drop-shadow-md"
              />

              <div className="bg-[#fffef8] p-4 pb-6 rounded-sm border-2 border-[#e5d2b3] max-w-[330px] shadow-2xl">
                <div className="aspect-[4/5] overflow-hidden rounded border border-[#ebdcc2] bg-stone-100">
                  <img
                    src={site.profileImage}
                    alt={`${site.name} portrait`}
                    className="h-full w-full object-cover pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="mt-3 text-center">
                  <div className="font-display text-2xl font-bold text-[#4a2e16]">
                    {site.name}
                  </div>
                  <div className="font-sans text-xs text-[#8c5a2c] font-semibold mt-0.5">
                    Security Researcher & Developer
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Lower Sand Area: Scroll-Driven Scuttling Crab Character */}
        <div className="relative w-full h-36 sm:h-44 mt-8 overflow-visible pointer-events-none">
          <img
            src="/hackcanada/footsteps-detailed.Ba2KagYq.webp"
            alt=""
            className="absolute left-[14%] top-[48%] w-24 sm:w-32 opacity-50 rotate-6"
          />
          <img
            src="/hackcanada/clam.webp"
            alt=""
            className="absolute right-[18%] top-[25%] w-12 sm:w-16 opacity-85 rotate-12"
          />
          <img
            src="/hackcanada/conch.webp"
            alt=""
            className="absolute left-[8%] bottom-[10%] w-10 sm:w-14 opacity-85 -rotate-12"
          />

          <motion.div
            style={{ x: crabX, y: crabY, rotate: crabRot }}
            drag
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            dragElastic={0.85}
            dragTransition={{ bounceStiffness: 420, bounceDamping: 20 }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 1.25, cursor: 'grabbing' }}
            className="pointer-events-auto absolute top-[12%] left-[8%] z-30 cursor-grab active:cursor-grabbing select-none"
            title="Scroll to see the crab scuttle across the sand, or drag it!"
          >
            <img
              src="/hackcanada/crab 1.D9B-r5Ea.webp"
              alt="Scuttling crab on sand"
              className="w-28 sm:w-36 pointer-events-none drop-shadow-[0_10px_14px_rgba(70,35,10,0.3)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
