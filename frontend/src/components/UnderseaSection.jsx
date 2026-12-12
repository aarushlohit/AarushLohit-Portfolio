import { useState } from 'react'
import { AuthorStudio } from './AuthorStudio.jsx'
import { BubblesOverlay } from './BubblesOverlay.jsx'
import {
  certifications,
  communityLeadership,
  achievements,
  skillCategories,
  site,
} from '../data/content.js'
import { ExternalIcon, GitHubIcon, LinkedInIcon, MailIcon } from './icons.jsx'

const FAQS = [
  {
    q: 'How are the 100+ vulnerabilities discovered and reported?',
    a: 'All discoveries are identified standalone through independent security reconnaissance outside commercial bug bounty programs. Disclosures follow strict responsible disclosure standards coordinating with CERT-In and organizational security teams to safeguard user PII.',
  },
  {
    q: 'What is the background behind the 17+ critical news database takeover?',
    a: 'While researching high-impact public media portals, a chained privilege escalation and database takeover vector was discovered that exposed 10,000+ employee records (including high-resolution photos, GPS coordinates, phone numbers, and emails). The vulnerability was documented and safely coordinated for patch verification.',
  },
  {
    q: 'What technologies power the Python CLI tool with 2,500+ downloads?',
    a: 'Built with Python and distributed through PyPI, `aarushlohit-git` simplifies daily Git automation and continuous repository management routines with minimal command-line friction.',
  },
  {
    q: 'How does authoring 5 science fiction books relate to cybersecurity?',
    a: 'Hard science fiction world-building and cybersecurity share identical mental models: stress-testing complex interconnected systems, finding unexpected boundary conditions, and designing defense-in-depth protocols against systemic collapse.',
  },
]

export function UnderseaSection() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <section
      id="undersea"
      data-water-env
      className="relative w-full text-white pt-28 pb-52 sm:pb-64 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #2389e8 0%, #1d82ed 14%, #1968be 38%, #144684 60%, #4da9e8 84%, #75c6f2 100%)',
      }}
    >
      {/* 1. HackCanada Painted Undersea Reef Backdrop (Upper Reef + Central Light Shaft) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1550px] opacity-95 bg-top bg-no-repeat bg-cover"
        style={{
          backgroundImage: `url('/hackcanada/undersea-background-1.DoVboMmx.webp')`,
          WebkitMaskImage:
            'linear-gradient(to bottom, #000 0%, #000 68%, rgba(0,0,0,0.8) 84%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, #000 0%, #000 68%, rgba(0,0,0,0.8) 84%, transparent 100%)',
        }}
      />

      {/* 2. HackCanada Bright Stippled Caustic Water (Runs Behind Mid-to-Bottom Reef) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[900px] bottom-0 opacity-85 bg-top bg-repeat-y"
        style={{
          backgroundImage: `url('/hackcanada/undersea-bg.webp')`,
          backgroundSize: '100% auto',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.74) 12%, #000 24%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.74) 12%, #000 24%)',
        }}
      />

      {/* 3. Diagonal Sunlight Rays (Upper Entry + Lower Seabed Shaft) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-[15%] w-[130%] h-[680px] opacity-40 mix-blend-plus-lighter rotate-[20deg] bg-top bg-no-repeat bg-cover"
        style={{ backgroundImage: `url('/hackcanada/sunlight.webp')` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-44 -left-[10%] w-[120%] h-[640px] opacity-35 mix-blend-plus-lighter rotate-[18deg] bg-top bg-no-repeat bg-cover"
        style={{ backgroundImage: `url('/hackcanada/sunlight.webp')` }}
      />

      {/* Ambient Rising Water Bubbles */}
      <BubblesOverlay count={30} />

      {/* 4. Full-Color Painted Swimming Marine Creatures in Open Margin Lanes */}
      <img
        src="/hackcanada/swim-beaver3.webp"
        alt="Scuba Beaver"
        className="absolute top-16 left-[3%] w-24 sm:w-36 opacity-95 animate-float-bob pointer-events-none z-20 drop-shadow-[0_10px_18px_rgba(7,32,65,0.35)]"
      />
      <img
        src="/hackcanada/swim-jellyfish.webp"
        alt="Swimming Jellyfish"
        className="absolute top-28 right-[5%] w-20 sm:w-28 opacity-95 animate-jelly pointer-events-none z-20 drop-shadow-[0_10px_18px_rgba(7,32,65,0.35)]"
      />
      <img
        src="/hackcanada/swim-jellyfish.webp"
        alt="Swimming Jellyfish"
        className="hidden lg:block absolute top-[44%] left-[3%] w-20 opacity-90 animate-jelly pointer-events-none z-20"
      />
      <img
        src="/hackcanada/swim-beaver3.webp"
        alt="Scuba Beaver"
        className="hidden lg:block absolute top-[62%] right-[3%] w-28 opacity-90 animate-float-bob-delay pointer-events-none z-20"
      />

      <div className="relative mx-auto max-w-5xl px-6 z-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="font-display text-5xl sm:text-7xl font-black text-white"
            style={{
              textShadow: '0 4px 16px rgba(7, 32, 65, 0.35), 0 3px 0 #0d4375',
            }}
          >
            The Undersea Archive
          </h2>
          <p
            className="font-display text-xl sm:text-2xl text-[#e0f6ff] max-w-xl mx-auto mt-2"
            style={{ textShadow: '0 2px 6px rgba(7, 32, 65, 0.35)' }}
          >
            Dive beneath the waves to explore published literature, diving toolkits, and sunken knowledge.
          </p>
        </div>

        {/* 1. 5 Sci-Fi Books Author Studio */}
        <div id="author" className="mb-24">
          <AuthorStudio />
        </div>

        {/* 2. Skills & Tool Rack (Luminous HackCanada Cards) */}
        <div id="skills" className="mb-24">
          <div className="text-center mb-10">
            <h3
              className="font-display text-4xl sm:text-5xl font-black text-white"
              style={{ textShadow: '0 3px 0 #0d4375, 0 6px 14px rgba(7,32,65,0.35)' }}
            >
              Diving Equipment & Tool Rack
            </h3>
            <p className="font-sans text-sm text-[#dff5ff] mt-1 font-medium">
              Active engineering technologies, protocols, and reconnaissance toolsets
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {skillCategories.map((cat, idx) => (
              <div
                key={cat.title}
                className="rounded-2xl border-3 border-[#93e2ff] bg-white/95 p-6 shadow-[0_8px_18px_rgba(7,32,65,0.22)] hover:-translate-y-1 transition-transform"
              >
                <div className="flex items-center justify-between border-b-2 border-[#e1f2fd] pb-3 mb-4">
                  <h4 className="font-display text-xl font-bold text-[#0c3559]">
                    {cat.title}
                  </h4>
                  <span className="font-display text-xs font-bold px-3 py-1 rounded-full bg-[#e3f4ff] text-[#0f5b94] border border-[#b4e0fc]">
                    rack #{idx + 1}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#f0f9ff] px-3.5 py-1 font-sans text-xs font-semibold text-[#134e7a] border border-[#c7e7fa]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Treasure Chest & Olive-Kelp Leaf FAQ */}
        <div id="faq" className="grid gap-10 lg:grid-cols-12 lg:items-start mb-24">
          <div className="lg:col-span-4 text-center flex flex-col items-center">
            <img
              src="/hackcanada/treasure.webp"
              alt="Treasure Chest"
              className="w-56 sm:w-68 animate-float-bob drop-shadow-[0_14px_26px_rgba(7,32,65,0.35)] mb-4"
            />
            <h4
              className="font-display text-3xl font-black text-[#ffe19b]"
              style={{ textShadow: '0 2px 6px rgba(7,32,65,0.45)' }}
            >
              Sunken Knowledge
            </h4>
            <p className="font-sans text-xs sm:text-sm text-[#e3f6ff] mt-1 max-w-xs">
              Frequent questions on standalone security, vulnerability disclosures, and authored works.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {FAQS.map((faq, i) => {
              const isOpen = openFaq === i
              return (
                <div
                  key={i}
                  className="relative rounded-[2rem] border-3 border-[#b5d649] bg-[#6d8b10]/95 overflow-hidden transition-all shadow-[0_8px_18px_rgba(7,32,65,0.25)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src="/hackcanada/answer-leaf.webp"
                        alt=""
                        aria-hidden="true"
                        className="w-9 h-9 object-contain shrink-0"
                      />
                      <span className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                        {faq.q}
                      </span>
                    </div>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white font-bold text-sm transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-white/25 bg-[#536c0a]/90">
                      <p className="font-sans text-sm sm:text-base leading-relaxed text-white/95 pl-12">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* 4. Credentials & Certifications (White + Gold Trim Cards matching HackCanada Gold Sponsors) */}
        <div id="certifications" className="mb-24">
          <div className="text-center mb-8">
            <h3
              className="font-display text-4xl sm:text-5xl font-black text-[#ffe19b]"
              style={{ textShadow: '0 3px 0 #0d4375, 0 6px 14px rgba(7,32,65,0.35)' }}
            >
              Verified Credentials & Medallions
            </h3>
            <p className="font-sans text-sm text-[#e0f6ff] mt-1 font-medium">
              Verified enterprise & open-source achievements
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {certifications.map((cert) => (
              <a
                key={cert.title}
                href={cert.href || cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border-3 border-[#ffe19b] bg-white/95 p-5 shadow-[0_8px_16px_rgba(7,32,65,0.22)] hover:-translate-y-1 transition-all block text-left"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#fff5d6] text-[#8a5315] border border-[#f5d27a]">
                    {cert.issuer}
                  </span>
                  <ExternalIcon className="h-4 w-4 text-[#8a5315]/75 group-hover:text-[#8a5315] transition-colors" />
                </div>
                <h4 className="font-display text-lg font-bold text-[#2b1a08] group-hover:text-[#0f5b94] transition-colors">
                  {cert.title}
                </h4>
                <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                  <span>✓</span>
                  <span>Verified Credential</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* 5. Community & Leadership */}
        <div id="community" className="mb-24">
          <div className="text-center mb-8">
            <h3
              className="font-display text-4xl sm:text-5xl font-black text-white"
              style={{ textShadow: '0 3px 0 #0d4375, 0 6px 14px rgba(7,32,65,0.35)' }}
            >
              Expedition Crew & Community
            </h3>
            <p className="font-sans text-sm text-[#e0f6ff] mt-1 font-medium">
              Open-source mentoring, technical workshops, and collaborative initiatives
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {communityLeadership.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border-3 border-[#93e2ff] bg-white/95 p-6 shadow-[0_8px_16px_rgba(7,32,65,0.22)]"
              >
                <h4 className="font-display text-xl font-bold text-[#0c3559] mb-2">
                  {item.title}
                </h4>
                <p className="font-sans text-sm leading-relaxed text-[#2b4c6b]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Milestones */}
        <div id="achievements" className="mb-24">
          <div className="text-center mb-8">
            <h3
              className="font-display text-4xl sm:text-5xl font-black text-white"
              style={{ textShadow: '0 3px 0 #0d4375, 0 6px 14px rgba(7,32,65,0.35)' }}
            >
              Milestones & Depth Records
            </h3>
            <p className="font-sans text-sm text-[#e0f6ff] mt-1 font-medium">
              Historical progression across responsible disclosures and open engineering
            </p>
          </div>

          <div className="space-y-4">
            {achievements.map((a, i) => (
              <div
                key={a.title}
                className="rounded-2xl border-2 border-[#93e2ff] bg-white/95 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_8px_16px_rgba(7,32,65,0.2)]"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e3f4ff] text-[#0f5b94] font-display font-black text-sm border border-[#b4e0fc]">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="font-display text-lg sm:text-xl font-bold text-[#0c3559]">
                      {a.title}
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-[#2b4c6b] mt-0.5">
                      {a.detail}
                    </p>
                  </div>
                </div>
                <span className="font-display text-xs font-bold px-3 py-1 rounded-full bg-[#fff5d6] text-[#7a4b1d] border border-[#f5d27a] shrink-0 self-start sm:self-center">
                  {a.period}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 7. Message in a Bottle: Sunlit Parchment Card Above Golden Seafloor */}
        <div
          id="contact"
          className="rounded-3xl border-3 border-[#f5c451] bg-[#fff9eb]/95 p-8 sm:p-12 text-center shadow-[0_14px_32px_rgba(7,32,65,0.25)] relative overflow-hidden"
        >
          <img
            src="/hackcanada/map-bottle.DxIpZrBc_Zcbacj.webp"
            alt="Message in a bottle"
            className="w-28 sm:w-36 mx-auto mb-4 animate-float-bob drop-shadow-[0_8px_16px_rgba(120,70,20,0.25)]"
          />

          <h3 className="font-display text-4xl sm:text-6xl font-black text-[#6e421c] mb-3">
            Message in a Bottle
          </h3>
          <p className="font-sans text-sm sm:text-base text-[#54402e] max-w-lg mx-auto mb-8">
            Reach out for independent security audits, responsible vulnerability coordination,
            open-source engineering, or technical collaboration.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={site.email}
              className="hero-apply hero-apply--wood !mt-0 !py-3 !px-6 !text-base"
              style={{
                '--wood': `url('/hackcanada/apply-wood.Br1NEC1Y.webp')`,
              }}
            >
              <MailIcon className="h-5 w-5" />
              <span>aarushlohit.developer@gmail.com</span>
            </a>

            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-apply !mt-0 !bg-[#1968be] hover:!bg-[#144684] !text-white border-2 border-[#93e2ff] !py-3 !px-6 !text-base shadow-lg"
            >
              <LinkedInIcon className="h-5 w-5" />
              <span>LinkedIn</span>
            </a>

            <a
              href={site.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-apply !mt-0 !bg-[#1968be] hover:!bg-[#144684] !text-white border-2 border-[#93e2ff] !py-3 !px-6 !text-base shadow-lg"
            >
              <GitHubIcon className="h-5 w-5" />
              <span>GitHub</span>
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-[#e8d5b5] text-xs text-[#7a5430] font-sans font-medium">
            Chennai, India / Remote Worldwide · Coordinated Vulnerability Disclosures
          </div>
        </div>
      </div>

      {/* 5. Authentic HackCanada Golden Sandy Sea Floor (Cropped to Bottom Sand Ridge) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-56 z-10 overflow-hidden"
      >
        <img
          src="/hackcanada/sandshore.webp"
          alt=""
          className="w-full h-full object-cover object-bottom"
        />
        <img
          src="/hackcanada/clam.webp"
          alt=""
          className="absolute bottom-4 left-[6%] w-16 sm:w-22 rotate-[-8deg] drop-shadow-md"
        />
        <img
          src="/hackcanada/starfish-1.webp"
          alt=""
          className="absolute bottom-3 left-[20%] w-16 sm:w-22 rotate-[-10deg] drop-shadow-md"
        />
        <img
          src="/hackcanada/pebble.webp"
          alt=""
          className="absolute bottom-3 left-[42%] w-14 sm:w-20 drop-shadow-md"
        />
        <img
          src="/hackcanada/starfish-2.webp"
          alt=""
          className="absolute bottom-5 right-[26%] w-16 sm:w-24 rotate-[12deg] drop-shadow-md"
        />
        <img
          src="/hackcanada/conch.webp"
          alt=""
          className="absolute bottom-4 right-[14%] w-14 sm:w-20 rotate-[14deg] drop-shadow-md"
        />
        <img
          src="/hackcanada/starfish-3.webp"
          alt=""
          className="absolute bottom-3 right-[4%] w-16 sm:w-22 rotate-[-6deg] drop-shadow-md"
        />
      </div>
    </section>
  )
}
