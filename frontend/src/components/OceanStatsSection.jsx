import { motion } from 'framer-motion'

export function OceanStatsSection() {
  const stickers = [
    {
      img: '/hackcanada/purpfish 1.BKDW_ENU.webp',
      alt: 'Purple Fish Sticker',
      stat: '100+',
      label: 'Standalone Bugs',
      sub: 'Found & Disclosed',
      rotate: 'rotate-[-6deg]',
      textPos: 'top-[52%] left-[56%]',
      textRot: 'rotate-[-8deg]',
      maxWidth: 'w-[60%]',
    },
    {
      img: '/hackcanada/starfish 1.CZHEKq-t.webp',
      alt: 'Starfish Sticker',
      stat: '17+',
      label: 'Critical Bugs',
      sub: '10K+ PII Protected',
      rotate: 'rotate-[5deg]',
      textPos: 'top-[53%] left-[50%]',
      textRot: 'rotate-[4deg]',
      maxWidth: 'w-[56%]',
    },
    {
      img: '/hackcanada/crab 1.D9B-r5Ea.webp',
      alt: 'Crab Sticker',
      stat: '2,500+',
      label: 'PyPI Installs',
      sub: 'Open-Source CLI',
      rotate: 'rotate-[-5deg]',
      textPos: 'top-[62%] left-[50%]',
      textRot: 'rotate-[-3deg]',
      maxWidth: 'w-[58%]',
    },
    {
      img: '/hackcanada/bluefish 1.ZFs2XkKY.webp',
      alt: 'Blue Fish Sticker',
      stat: '5 Books',
      label: 'Published Author',
      sub: 'Sci-Fi Fiction',
      rotate: 'rotate-[7deg]',
      textPos: 'top-[50%] left-[54%]',
      textRot: 'rotate-[6deg]',
      maxWidth: 'w-[56%]',
    },
    {
      img: '/hackcanada/turtlenobow 1.CDgyBGOr.webp',
      alt: 'Sea Turtle Sticker',
      stat: 'CERT-In',
      label: 'Coordinated',
      sub: 'NPTEL & NIC Portals',
      rotate: 'rotate-[-5deg]',
      textPos: 'top-[52%] left-[53%]',
      textRot: 'rotate-[-4deg]',
      maxWidth: 'w-[56%]',
    },
  ]

  return (
    <section
      id="signals"
      data-water-env
      className="relative isolate z-20 -mt-4 w-full overflow-x-clip py-20 px-6 text-white"
      style={{
        backgroundColor: '#f8dfc7',
        backgroundImage: `url('/hackcanada/sandbackground2.3jWaceAD.webp')`,
        backgroundSize: '100% auto',
        backgroundRepeat: 'repeat-y',
      }}
    >
      {/* Decorative Coastal Shells & Footprints on the Sand */}
      <img
        src="/hackcanada/footsteps-detailed.Ba2KagYq.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-[8%] w-24 sm:w-32 opacity-55 -rotate-12"
      />
      <img
        src="/hackcanada/conch.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[6%] w-14 sm:w-20 opacity-85 -rotate-12"
      />
      <img
        src="/hackcanada/clam.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[6%] w-14 sm:w-20 opacity-85 rotate-12"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Clean HackCanada-Style Display Heading */}
        <div className="text-center mb-14 px-2">
          <h2
            className="font-display text-center text-4xl sm:text-6xl md:text-7xl font-black text-[#87562B] leading-[1.02]"
            style={{
              textShadow: '0 4px 6px rgba(86,45,20,0.28)',
            }}
          >
            Verified Research & Production Signals
          </h2>
          <p className="font-display text-xl sm:text-2xl font-bold text-[#a66d3a] mt-3">
            Independently Discovered, Coordinated, and Open-Sourced
          </p>
        </div>

        {/* Large Hand-Painted Die-Cut Marine Stickers */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-12 lg:gap-14 items-center">
          {stickers.map((s) => (
            <motion.div
              key={s.label}
              drag
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.8}
              dragTransition={{ bounceStiffness: 420, bounceDamping: 22 }}
              whileHover={{ scale: 1.08, rotate: 0 }}
              whileTap={{ scale: 1.14, cursor: 'grabbing' }}
              className={`relative cursor-grab active:cursor-grabbing select-none w-[280px] sm:w-[330px] lg:w-[360px] drop-shadow-[0_14px_26px_rgba(40,20,10,0.3)] ${s.rotate}`}
              title="Drag & toss sticker!"
            >
              <img
                src={s.img}
                alt={s.alt}
                draggable="false"
                className="w-full h-auto block pointer-events-none"
              />

              <div
                className={`absolute -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none ${s.maxWidth} ${s.textPos} ${s.textRot}`}
              >
                <div
                  className="font-display font-black text-3xl sm:text-4xl text-white leading-none tracking-tight"
                  style={{
                    textShadow:
                      '0 2px 0 #3a1505, 0 4px 0 #2a1005, 0 5px 8px rgba(0,0,0,0.45)',
                  }}
                >
                  {s.stat}
                </div>
                <div
                  className="font-display font-bold text-sm sm:text-base text-white leading-tight mt-1"
                  style={{
                    textShadow: '0 1px 3px rgba(0,0,0,0.75)',
                  }}
                >
                  {s.label}
                </div>
                <div
                  className="font-sans text-[11px] font-semibold text-amber-100 leading-tight mt-0.5"
                  style={{
                    textShadow: '0 1px 2px rgba(0,0,0,0.85)',
                  }}
                >
                  {s.sub}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
