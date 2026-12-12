import { MotionSection } from './MotionSection.jsx'

export function Section({
  id,
  title,
  eyebrow,
  icon = '🪵',
  children,
  className = '',
  sectionClassName = '',
  maxWidth = 'max-w-5xl',
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 py-16 sm:py-20 relative ${sectionClassName}`}
    >
      <MotionSection className={className}>
        <div className={`mx-auto ${maxWidth} px-4 sm:px-6`}>
          {(eyebrow || title) && (
            <div className="mb-12 text-center flex flex-col items-center">
              {eyebrow && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f2e6cb] dark:bg-[#1a2c3d] border border-[#d5c39e] dark:border-[#2f4963] font-display text-xs font-bold uppercase tracking-wider text-[#634220] dark:text-[#9bc2e5] mb-3">
                  <span>{icon}</span>
                  <span>{eyebrow}</span>
                </div>
              )}
              {title && (
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#3b2a1a] dark:text-[#f2f7fc] drop-shadow-sm">
                  {title}
                </h2>
              )}
            </div>
          )}
          {children}
        </div>
      </MotionSection>
    </section>
  )
}
