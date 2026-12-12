import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const COLLECTIBLES = [
  {
    key: 'logs',
    label: 'Driftwood Log',
    img: '/hackcanada/log.CVod6LFQ.webp',
    rockTilt: '-rotate-6',
  },
  {
    key: 'sticks',
    label: 'Woodchips',
    img: '/hackcanada/woodchips.lC4LtNwD.webp',
    rockTilt: 'rotate-3',
  },
  {
    key: 'glue',
    label: 'Pine Resin Glue',
    img: '/hackcanada/glue.DdUSWSMe.webp',
    rockTilt: '-rotate-3',
  },
]

export function MinigameRock() {
  const [rocksMoved, setRocksMoved] = useState({
    logs: false,
    sticks: false,
    glue: false,
  })
  const [items, setItems] = useState({
    logs: false,
    sticks: false,
    glue: false,
  })
  const [crafted, setCrafted] = useState(false)

  const collectedCount = Object.values(items).filter(Boolean).length
  const allCollected = collectedCount === 3

  const uncoverRock = (key) => {
    setRocksMoved((prev) => ({ ...prev, [key]: true }))
  }

  const collectItem = (key) => {
    setItems((prev) => ({ ...prev, [key]: true }))
  }

  return (
    <section
      className="relative w-full py-16 px-6 overflow-x-clip select-none"
      style={{
        backgroundImage: `url('/hackcanada/sand background.i0bKEMSM.webp')`,
        backgroundSize: '100% auto',
        backgroundRepeat: 'repeat-y',
      }}
    >
      <div className="mx-auto max-w-4xl text-center">
        {/* Hand-lettered Title Directly on the Sand (No Generic Box) */}
        <h3
          className="font-display text-4xl sm:text-6xl font-black text-[#87562B] leading-none"
          style={{ textShadow: '0 3px 2px rgba(86,45,20,0.22)' }}
        >
          Something is hidden under the rocks...
        </h3>
        <p className="font-display text-lg sm:text-xl text-[#9c693a] mt-2">
          Click or drag the coastal boulders away to uncover the crafting supplies on the sand.
        </p>

        {/* 3 Hand-Painted Boulders & Collectibles Sitting Directly on the Sand */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 items-center justify-items-center">
          {COLLECTIBLES.map((c, idx) => {
            const uncovered = rocksMoved[c.key]
            const collected = items[c.key]

            return (
              <div
                key={c.key}
                className="relative flex flex-col items-center justify-center h-48 w-48"
              >
                {/* Collectible Item Resting on Sand (Revealed under rock) */}
                <motion.button
                  type="button"
                  onClick={() => uncovered && !collected && collectItem(c.key)}
                  disabled={!uncovered || collected}
                  whileHover={uncovered && !collected ? { scale: 1.12, rotate: -4 } : undefined}
                  whileTap={uncovered && !collected ? { scale: 0.94 } : undefined}
                  className={`relative flex flex-col items-center justify-center transition-all ${
                    uncovered && !collected
                      ? 'cursor-pointer opacity-100'
                      : collected
                        ? 'opacity-35 scale-90 cursor-default'
                        : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={c.img}
                    alt={c.label}
                    draggable="false"
                    className="w-28 h-28 object-contain drop-shadow-[0_10px_12px_rgba(70,35,10,0.28)]"
                  />
                  <span className="mt-2 font-display text-sm font-bold text-[#6e421c]">
                    {collected ? `${c.label} ✓` : `Collect ${c.label}`}
                  </span>
                </motion.button>

                {/* Hand-Painted Boulder Covering the Item */}
                <AnimatePresence>
                  {!uncovered && (
                    <motion.button
                      type="button"
                      onClick={() => uncoverRock(c.key)}
                      drag
                      dragConstraints={{ left: -60, right: 60, top: -40, bottom: 40 }}
                      dragElastic={0.6}
                      onDragEnd={(_, info) => {
                        if (Math.hypot(info.offset.x, info.offset.y) > 25) {
                          uncoverRock(c.key)
                        }
                      }}
                      whileHover={{ scale: 1.07, rotate: idx % 2 === 0 ? -4 : 4 }}
                      whileTap={{ scale: 0.95, cursor: 'grabbing' }}
                      exit={{
                        x: idx % 2 === 0 ? -120 : 120,
                        y: -30,
                        rotate: idx % 2 === 0 ? -35 : 35,
                        opacity: 0,
                      }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className={`absolute inset-0 m-auto flex flex-col items-center justify-center cursor-grab active:cursor-grabbing ${c.rockTilt}`}
                      aria-label={`Move boulder covering ${c.label}`}
                    >
                      <img
                        src="/hackcanada/rock.webp"
                        alt="Coastal Boulder"
                        draggable="false"
                        className="w-40 h-auto object-contain drop-shadow-[0_14px_16px_rgba(60,30,10,0.35)] pointer-events-none"
                      />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        {/* Carved Wooden Inventory & Craft Action */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <div
            className="inline-flex items-center gap-5 px-6 py-3 rounded-full border-2 border-[#5a2f12] shadow-lg text-white font-display"
            style={{
              background: `linear-gradient(180deg, rgba(255,230,200,0.14), rgba(45,18,4,0.22)), url('/hackcanada/apply-wood.Br1NEC1Y.webp') center / cover`,
            }}
          >
            <span className="text-sm font-bold tracking-wide uppercase text-amber-100">
              Satchel: {collectedCount}/3
            </span>
            <div className="flex items-center gap-3">
              {COLLECTIBLES.map((c) => (
                <div
                  key={c.key}
                  className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
                    items[c.key]
                      ? 'bg-[#fff6e3]/95 border-amber-300 scale-105 shadow'
                      : 'bg-black/25 border-white/25 opacity-45'
                  }`}
                  title={c.label}
                >
                  <img
                    src={c.img}
                    alt={c.label}
                    className="w-6 h-6 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {allCollected && !crafted && (
            <motion.button
              type="button"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={() => setCrafted(true)}
              className="hero-apply hero-apply--wood !mt-2 cursor-pointer"
              style={{
                '--wood': `url('/hackcanada/apply-wood.Br1NEC1Y.webp')`,
              }}
            >
              <span>Craft Beaver Paddle</span>
              <span className="hero-apply-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Crafted Paddle Celebration Modal */}
      {crafted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            className="w-full max-w-md rounded-3xl border-4 border-[#593517] bg-[#fffcf4] p-8 text-center shadow-2xl"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <img
              src="/hackcanada/paddle.CGJzzVDQ.webp"
              alt="Crafted Wooden Paddle"
              className="w-32 h-32 mx-auto object-contain mb-3 drop-shadow-lg animate-float-bob"
            />
            <h4 className="font-display text-3xl font-black text-[#3d2714]">
              Paddle Crafted!
            </h4>
            <p className="font-sans text-sm text-[#5d442c] my-3 leading-relaxed">
              You uncovered all coastal supplies and crafted the wooden paddle to explore
              A. Lohit’s 100+ vulnerability discoveries and open-source tools.
            </p>
            <div className="p-3 rounded-xl bg-amber-100 border border-amber-300 font-mono text-xs font-bold text-amber-900 mb-6">
              FLAG&#123;COASTAL_BEAVER_RECON_VERIFIED&#125;
            </div>
            <button
              type="button"
              onClick={() => setCrafted(false)}
              className="hero-apply hero-apply--wood !mt-0 !w-full justify-center cursor-pointer"
              style={{
                '--wood': `url('/hackcanada/apply-wood.Br1NEC1Y.webp')`,
              }}
            >
              Set Sail!
            </button>
          </motion.div>
        </div>
      )}
    </section>
  )
}
