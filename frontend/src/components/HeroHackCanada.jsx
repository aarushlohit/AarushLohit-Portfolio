import { site } from '../data/content.js'

export function HeroHackCanada() {
  return (
    <section
      id="hero"
      className="relative isolate aspect-[1440/1102] w-full overflow-hidden bg-[#82bdf0]"
    >
      {/* 1. Sky Background */}
      <img
        src="/hackcanada/sky-background.wHvOQCF8.webp"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center animate-[fade-in-up_0.8s_ease-out_both]"
      />

      {/* 2. Drifting Clouds (Exact HackCanada percentages and timing) */}
      <div className="pointer-events-none absolute top-[11.9%] left-0 z-[5] h-[30.8%] w-full overflow-hidden">
        <div className="cloud-drift cloud-drift-a">
          <img
            src="/hackcanada/cloud-2.Br0MgspM.webp"
            alt=""
            className="absolute top-[-19.43%] left-0 h-[241.15%] w-[242.95%] max-w-none"
          />
        </div>
      </div>

      <div className="pointer-events-none absolute top-[34.6%] left-0 z-[5] h-[32.7%] w-full overflow-hidden">
        <div className="cloud-drift cloud-drift-b">
          <img
            src="/hackcanada/cloud-1.CxKA4knP.webp"
            alt=""
            className="absolute top-[-79.28%] left-[-49.73%] h-[310.5%] w-[149.73%] max-w-none"
          />
        </div>
      </div>

      <div className="pointer-events-none absolute top-[14%] left-0 z-[5] h-[18%] w-full overflow-hidden">
        <div className="cloud-drift cloud-drift-c">
          <img
            src="/hackcanada/beaver-cloud-optimized.vXbz_wrN.webp"
            alt=""
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      <div className="pointer-events-none absolute top-[2%] left-0 z-[5] h-[14%] w-full overflow-hidden">
        <div className="cloud-drift cloud-drift-d">
          <img
            src="/hackcanada/cloud-extra.DxMLPzQS.webp"
            alt=""
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      {/* 3. Ocean Waves Background (with water environment for swimming fish cursor) */}
      <div
        data-water-env
        className="pointer-events-auto absolute inset-x-0 bottom-0 z-0 h-[40%] bg-[length:100%_250%] bg-bottom bg-no-repeat animate-[fade-in-up_0.8s_ease-out_100ms_both]"
        style={{ backgroundImage: `url('/hackcanada/ocean.BjMYTK4o.webp')` }}
        aria-hidden="true"
      />

      {/* 4. Lighthouse Light Beam (Swaying) */}
      <div className="beam-sway pointer-events-none absolute top-[27%] right-[9%] z-[15] h-[45%] w-[26%]">
        <img
          src="/hackcanada/lightbeam.DUQnD9hV.svg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-contain object-right-top"
        />
      </div>

      {/* 5. Main Hero Headline & Wooden Apply Button (Exact HackCanada Styling) */}
      <div className="hero-headline pointer-events-none absolute top-[27%] left-[7.5%] z-40 text-white animate-[fade-in-up_0.8s_ease-out_500ms_both]">
        <h1
          className="pointer-events-auto font-display whitespace-nowrap text-[11.1vw] leading-[0.84] text-white"
          style={{
            textShadow:
              '0 2px 0 #5b1e10, 0 4px 0 #4a1508, 0 6px 0 #3a1006, 0 8px 12px rgba(0, 0, 0, 0.35)',
          }}
        >
          {site.name}
        </h1>
        <p className="pointer-events-auto font-display mt-[1.5vw] whitespace-nowrap text-[2.22vw] font-bold text-white drop-shadow-[0_2px_8px_rgba(20,50,80,0.55)]">
          <span>Cybersecurity Researcher</span>
          <span className="mx-2 text-white/80"> | </span>
          <span>100+ Disclosures</span>
          <span className="mx-2 text-white/80"> | </span>
          <span>Published Author</span>
        </p>

        <div className="flex items-center gap-3">
          <a
            href="#disclosures"
            className="hero-apply hero-apply--wood pointer-events-auto"
            style={{
              '--wood': `url('/hackcanada/apply-wood.Br1NEC1Y.webp')`,
            }}
          >
            <span>Explore Disclosures</span>
            <span className="hero-apply-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      {/* 6. Lighthouse on the Coast */}
      <div className="pointer-events-none absolute top-[19%] right-[3.1%] z-10 h-[75.5%] w-[32.4%] overflow-hidden animate-[fade-in-up_0.8s_ease-out_200ms_both]">
        <img
          src="/hackcanada/lighthouse.B4uYCakS.webp"
          alt="Lighthouse on the coast"
          className="absolute top-0 left-[22.45%] h-[74.12%] w-[102.45%] max-w-none"
        />
      </div>

      {/* 7. Grassy Cliff, Flowers, and Fence */}
      <div className="pointer-events-none absolute top-[43%] right-[-0.6%] z-[11] h-[52.1%] w-[41.1%] overflow-hidden animate-[fade-in-up_0.8s_ease-out_250ms_both]">
        <img
          src="/hackcanada/grass.CF4XpOSZ.webp"
          alt=""
          className="absolute top-[-109.21%] left-[-112.81%] h-[204.5%] w-[212.81%] max-w-none"
        />
        <img
          src="/hackcanada/flowers.I11mHxLF.webp"
          alt=""
          className="absolute top-[-109.19%] left-[-113.57%] h-[204.44%] w-[212.74%] max-w-none"
        />
        <img
          src="/hackcanada/fence.CMQfL695.webp"
          alt=""
          className="absolute top-[-109.21%] left-[-110.79%] h-[204.5%] w-[212.81%] max-w-none"
        />
      </div>

      {/* 8. The Bobbing Boat & Beaver Mascot (Exact 3-Layer HackCanada Assembly) */}
      {/* Layer A: Boat Back & Ripples */}
      <div className="boat-bob pointer-events-none absolute top-[62%] left-[6.5%] z-20 h-[25.2%] w-[42.9%] overflow-hidden">
        <img
          src="/hackcanada/ripples.B7wSUZh5.webp"
          alt=""
          className="absolute top-[-321.53%] left-[0.16%] h-[474.4%] w-[213.13%] max-w-none"
        />
        <img
          src="/hackcanada/boat-back.DcSKuEZX.webp"
          alt=""
          className="absolute top-[-66.64%] left-0 h-[166.73%] w-full max-w-none"
        />
      </div>

      {/* Layer B: Beaver Mascot with Flagpole & Red Flag */}
      <div className="boat-bob pointer-events-none absolute top-[45%] left-[19.6%] z-20 h-[32.7%] w-[32.6%] overflow-hidden">
        <img
          src="/hackcanada/beaver-stance.BAMsjDe5.webp"
          alt="Hack Canada beaver holding a flag"
          className="absolute top-[-41.29%] left-0 h-[141.36%] w-[139.82%] max-w-none"
        />
        <img
          src="/hackcanada/beaver-pole.Dpy7mZlr.webp"
          alt=""
          className="absolute top-[-41.98%] -left-[0.07%] h-[141.98%] w-[139.97%] max-w-none"
        />
        <img
          src="/hackcanada/beaver-red-flag.9LaHjOom.webp"
          alt=""
          className="absolute top-[-41.55%] -left-[0.59%] h-[142.23%] w-[140.21%] max-w-none -rotate-[3.66deg]"
        />
      </div>

      {/* Layer C: Boat Front Hull */}
      <div className="boat-bob-front pointer-events-none absolute top-[62%] left-[6.5%] z-30 h-[25.2%] w-[42.9%] overflow-hidden">
        <img
          src="/hackcanada/boat-front.aZuQ0yts.webp"
          alt="Wooden boat floating on the water"
          className="absolute top-[-66.64%] left-0 h-[166.73%] w-full max-w-none"
        />
      </div>
    </section>
  )
}
