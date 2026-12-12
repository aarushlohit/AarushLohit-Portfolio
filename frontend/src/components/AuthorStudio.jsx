import { useState } from 'react'
import { BookIcon } from './icons.jsx'

const BOOKS = [
  {
    title: 'Chronicles of the Cybernetic Frontier',
    subtitle: 'Hard Science Fiction / Cybernetics',
    theme: 'AI autonomy, quantum encryption, and digital boundaries',
    blurb:
      'Exploring rogue computational architectures, autonomous synthetic intelligence, and the defensive countermeasures required to protect free human thought in deep cyber networks.',
  },
  {
    title: 'Echoes of the Grid Horizon',
    subtitle: 'Speculative Tech Fiction',
    theme: 'Decentralized nodes & distributed resilience',
    blurb:
      'A narrative dive into post-infrastructure networks where isolated enclaves must re-engineer secure communication over air-gapped radio and optical relays.',
  },
  {
    title: 'The Silicon Sentinel Protocol',
    subtitle: 'Technothriller',
    theme: 'Intrusion analysis & planetary defense',
    blurb:
      'When deep-space listening arrays trigger anomalous intrusion signatures, a lonely systems engineer must deconstruct the alien payload before it overwrites orbital relays.',
  },
  {
    title: 'Architects of the Neon Void',
    subtitle: 'Cyberpunk & Systems Design',
    theme: 'Zero-trust societal frameworks',
    blurb:
      'In a metropolis entirely governed by algorithmic trust scores, an insurgent cipher guild develops cryptographic zero-knowledge protocols to protect citizen identity.',
  },
  {
    title: 'Beyond the Binary Veil',
    subtitle: 'Philosophical Speculative Fiction',
    theme: 'Consciousness, recursion, and computation',
    blurb:
      'Investigating the edge boundary between deterministic machine instructions and human subjective intuition in an era of boundless neural modeling.',
  },
]

export function AuthorStudio() {
  const [selectedBook, setSelectedBook] = useState(0)
  const active = BOOKS[selectedBook]

  return (
    <div className="rounded-3xl bg-white/95 border-3 border-[#ffe19b] p-6 sm:p-10 shadow-[0_12px_28px_rgba(7,32,65,0.22)]">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b-2 border-[#e2eef8] pb-6 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2 font-display text-sm text-[#0f5b94] font-bold tracking-wide uppercase">
            <BookIcon className="h-4 w-4" />
            Literary Works & Speculative Fiction
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0c3559]">
            The Sci-Fi Author's Cabin
          </h3>
        </div>
        <span className="font-display text-xs font-bold px-3 py-1 rounded-full bg-[#fff5d6] text-[#7a4b1d] border border-[#f5d27a]">
          🏆 BriBooks Top Author (2024–2025)
        </span>
      </div>

      <p className="font-sans text-sm sm:text-base leading-relaxed text-[#54402e] dark:text-[#c4d7e8] mb-8">
        Author of five published science fiction books exploring the intersection of future cybernetics,
        speculative architectures, and cryptography.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Book Selector */}
        <div className="lg:col-span-5 flex flex-col gap-2">
          {BOOKS.map((b, idx) => {
            const isSelected = idx === selectedBook
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedBook(idx)}
                className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer font-display ${
                  isSelected
                    ? 'sign-wood !shadow-md translate-y-[-2px]'
                    : 'bg-[#faf4e6] dark:bg-[#192636] border-[#e2d3b5] dark:border-[#273a4d] text-[#4d3622] dark:text-[#d3e5f5] hover:bg-[#f3ead3]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs opacity-75">Volume 0{idx + 1}</span>
                  <span className="font-bold text-sm">{b.title}</span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Selected Volume */}
        <div className="lg:col-span-7 rounded-2xl border-2 border-[#e6d8bc] dark:border-[#293d52] bg-[#fbf7ed] dark:bg-[#14202d] p-6 sm:p-8">
          <div className="font-display text-xs font-bold text-[#8c5a2c] dark:text-[#9bc2e5] mb-1 uppercase">
            Book 0{selectedBook + 1} · {active.subtitle}
          </div>
          <h4 className="font-display text-xl sm:text-2xl font-bold text-[#352516] dark:text-[#f2f7fc] mb-2">
            {active.title}
          </h4>
          <p className="font-sans text-xs font-semibold text-[#735538] dark:text-[#a0c2e0] mb-5">
            Core Theme: {active.theme}
          </p>

          <blockquote className="border-l-4 border-[#8c552b] pl-4 py-1.5 italic font-sans text-sm sm:text-base leading-relaxed text-[#453221] dark:text-[#cbdff2]">
            “{active.blurb}”
          </blockquote>

          <div className="mt-8 pt-4 border-t border-[#ebdcc2] dark:border-[#273a4d] flex items-center justify-between font-display text-xs text-[#735538] dark:text-[#9bc2e5]">
            <span>Published Print & Digital</span>
            <span>BriBooks Young Author Fair</span>
          </div>
        </div>
      </div>
    </div>
  )
}
