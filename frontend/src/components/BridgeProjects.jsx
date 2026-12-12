import { projects } from '../data/content.js'
import { ProjectCard } from './ProjectCard.jsx'

export function BridgeProjects() {
  return (
    <section
      id="projects"
      data-water-env
      className="relative w-full py-16 overflow-hidden"
      style={{
        backgroundColor: '#f8dfc7',
        backgroundImage: `url('/hackcanada/sand background.i0bKEMSM.webp')`,
        backgroundSize: '100% auto',
        backgroundRepeat: 'repeat-y',
      }}
    >
      {/* 1. Full-Width Wooden Dock Pier Banner with Walking Beaver */}
      <div className="relative w-full mb-12">
        <div className="relative w-full overflow-hidden border-y-4 border-[#3a1d0b] shadow-2xl bg-[#543118]">
          <img
            src="/hackcanada/bridge.CHkTdc9a.webp"
            alt="Wooden Dock Pier"
            className="w-full h-44 sm:h-64 object-cover opacity-90"
          />

          {/* Walking Beaver Mascot on Pier */}
          <div className="absolute bottom-4 left-6 sm:left-16 flex items-center gap-3 bg-[#241308]/85 backdrop-blur-md px-5 py-2.5 rounded-2xl border-2 border-[#82542e] text-white shadow-xl">
            <img
              src="/hackcanada/chip-walk-lwalk.DZ_zYnAI.webp"
              alt="Walking Beaver"
              className="w-12 sm:w-16 animate-float-bob"
            />
            <div>
              <div className="font-display font-black text-base sm:text-xl leading-tight text-amber-200">
                Crossing the Engineering Dock
              </div>
              <div className="font-sans text-xs text-stone-300">
                Shipped tools, mobile applications, & open-source projects
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Projects Showcase in Storybook Wood & Parchment Theme */}
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-10">
          <h2
            className="font-display text-4xl sm:text-6xl font-black text-[#87562B]"
            style={{ textShadow: '0 4px 6px rgba(86,45,20,0.28)' }}
          >
            Crafted Software & Open Source
          </h2>
          <p className="font-display text-lg sm:text-xl font-bold text-[#a66d3a] mt-2">
            Shipped security tools, mobile apps, and published packages
          </p>
        </div>

        <div className="grid gap-6">
          {projects.map((p, idx) => (
            <ProjectCard key={p.title} {...p} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
