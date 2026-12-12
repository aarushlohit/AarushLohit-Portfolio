import { motion, useReducedMotion } from 'framer-motion'
import { ExternalIcon, GitHubIcon, GlobeIcon } from './icons.jsx'

function LinkIcon({ kind, className }) {
  if (kind === 'github') return <GitHubIcon className={className} />
  if (kind === 'site') return <GlobeIcon className={className} />
  return <ExternalIcon className={className} />
}

export function ProjectCard({
  title,
  subtitle,
  description,
  tech,
  links,
  index = 0,
}) {
  const reduce = useReducedMotion()

  return (
    <motion.article
      className="card-storybook p-6 sm:p-8 relative overflow-hidden"
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-6% 0px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b-2 border-[#eee3cd] pb-4 mb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f2e6cb] font-display font-bold text-sm text-[#73481e] border border-[#dec399]">
            0{index + 1}
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#352516]">
            {title}
          </h3>
        </div>
        {subtitle && (
          <span className="font-display font-semibold text-xs px-3 py-1 rounded-full bg-[#faedd4] text-[#73481e] border border-[#e0cfad]">
            {subtitle}
          </span>
        )}
      </div>

      <p className="font-sans text-sm sm:text-base leading-relaxed text-[#54402e] mb-6">
        {description}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-2 border-[#eee3cd]">
        {tech?.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tech.map((t) => (
              <span
                key={t}
                className="rounded-full bg-[#f6edda] px-3 py-1 font-display text-xs font-semibold text-[#5a3f25] border border-[#e8d7b7]"
              >
                #{t}
              </span>
            ))}
          </div>
        )}

        {links?.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wood !py-1.5 !px-3.5 !text-xs"
              >
                <LinkIcon kind={link.kind} className="h-3.5 w-3.5" />
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  )
}
