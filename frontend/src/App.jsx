import { scrollSpyIds, site } from './data/content.js'
import { useScrollSpy } from './hooks/useScrollSpy.js'
import { Navbar } from './components/Navbar.jsx'
import { HeroHackCanada } from './components/HeroHackCanada.jsx'
import { AboutSandSection } from './components/AboutSandSection.jsx'
import { MinigameRock } from './components/MinigameRock.jsx'
import { OceanStatsSection } from './components/OceanStatsSection.jsx'
import { BridgeProjects } from './components/BridgeProjects.jsx'
import { DisclosuresDossier } from './components/DisclosuresDossier.jsx'
import { UnderseaSection } from './components/UnderseaSection.jsx'
import { FishCursor } from './components/FishCursor.jsx'
import { BubbleWashTransition } from './components/BubbleWashTransition.jsx'

export function App() {
  const activeSectionId = useScrollSpy(scrollSpyIds, 150)

  return (
    <div id="top" className="min-h-screen bg-[#f8dfc7] font-sans antialiased text-[#352516] selection:bg-[#f3cc86] selection:text-[#2e1c0c]">
      {/* Interactive Swimming Fish Cursor (HackCanada Feature) */}
      <FishCursor />

      {/* Full-Screen Scroll-Linked Bubble Wash Dive Transition into the Sea */}
      <BubbleWashTransition anchorSelector="#undersea" span={1.8} />

      {/* 1. Frosted Glass Capsule Navbar (HackCanada Style) */}
      <Navbar activeSectionId={activeSectionId} />

      {/* 2. Zone 1: Coastal Sky & Lighthouse Hero (Aspect 1440/1102) */}
      <HeroHackCanada />

      {/* 3. Zone 2: Sandy Beach Shoreline & About */}
      <AboutSandSection />

      {/* 4. Beachside Exploration Boulder Minigame */}
      <div className="relative z-20 -mt-6">
        <MinigameRock />
      </div>

      {/* 5. Zone 3: Ocean Turquoise Highlights & Die-Cut Marine Stickers */}
      <OceanStatsSection />

      {/* 6. Zone 4: Full-Bleed Wooden Dock Pier & Projects */}
      <BridgeProjects />

      {/* 7. Responsible Vulnerability Disclosures Dossier on Seamless Sand Shore */}
      <section
        id="disclosures"
        className="relative w-full pt-12 pb-28 px-6 overflow-hidden"
        style={{
          backgroundColor: '#f8dfc7',
          backgroundImage: `url('/hackcanada/sand background.i0bKEMSM.webp')`,
          backgroundSize: '100% auto',
          backgroundRepeat: 'repeat-y',
        }}
      >
        <img
          src="/hackcanada/footsteps-detailed.Ba2KagYq.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-10 left-[6%] w-24 sm:w-32 opacity-45 -rotate-12"
        />
        <img
          src="/hackcanada/clam.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-24 right-[7%] w-14 sm:w-20 opacity-80 rotate-12"
        />

        <div className="relative z-10 mx-auto max-w-5xl">
          <DisclosuresDossier />
        </div>

        {/* HackCanada Painted Shoreline Water Entry into the Sea */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-64 overflow-hidden bg-[#2389e8]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 28%, #000 58%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 28%, #000 58%)',
          }}
        >
          <img
            src="/hackcanada/water 1.B7V_ma1F.webp"
            alt=""
            className="w-full h-full object-cover object-top"
          />
        </div>
      </section>

      {/* 8. Zone 5: The Deep Ocean Floor, Author Studio, FAQ Kelp & Golden Vault */}
      <UnderseaSection />

      {/* 9. Oceanic Sea Floor Footer */}
      <footer className="relative bg-[#102b3d] text-cyan-100/90 py-8 px-6 text-center font-display">
        <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-base text-white">
            <span>🦫</span>
            <span>{site.name}</span>
            <span className="text-cyan-400/60">•</span>
            <span className="text-cyan-300/80 text-sm">Coastal Storybook Edition</span>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <a
              href="#top"
              className="hover:text-white transition-colors"
            >
              Back to Surface ↑
            </a>
            <a
              href={site.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="/easter-egg"
              className="text-amber-300/90 hover:text-amber-200 font-bold transition-colors"
            >
              🔒 [ Secret Room ]
            </a>
          </div>
        </div>

        <div className="mt-6 text-xs text-cyan-300/40 font-sans">
          © {new Date().getFullYear()} {site.name} · Authentically handcrafted coastal storybook portfolio
        </div>
      </footer>
    </div>
  )
}
export default App
