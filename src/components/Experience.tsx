import { motion } from 'framer-motion'
import type { ExperienceData } from '../types'

interface ExperienceProps {
  data: ExperienceData
}

export function Experience({ data }: ExperienceProps) {
  return (
    <motion.section
      id="experience"
      className="section-shell relative z-30 mb-6 md:mb-8"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      <p className="section-subtitle">{data.subtitle}</p>
      <h3 className="section-title">{data.title}</h3>
      <div className="mt-8 space-y-8 border-l-2 border-slate-800/80 pl-6 md:pl-8">
        {data.items.map((item, index) => (
          <motion.article
            key={`${item.company}-${item.period}`}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`group relative ${
              item.hoverPreview
                ? 'cursor-pointer transition-[z-index] hover:z-40 focus-within:z-40'
                : ''
            }`}
          >
            <span className="absolute -left-[33px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.6)] md:-left-[41px]" />
            <p className="text-sm font-bold tracking-wide text-sky-400">{item.period}</p>
            <h4 className="mt-1.5 text-xl font-bold text-slate-100">{item.company}</h4>
            <p className="text-sm font-semibold text-slate-400">{item.position}</p>
            <p className="mt-3 leading-relaxed text-slate-300">{item.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <span
                  key={`${item.company}-${tech}`}
                  className="rounded-full border border-slate-700/50 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-300 shadow-sm transition hover:border-sky-500/30 hover:bg-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>

            {item.hoverPreview ? (
              <div className="pointer-events-none absolute bottom-full left-0 z-50 mb-4 w-[min(24rem,82vw)] translate-y-2 rounded-2xl border border-slate-700/80 bg-slate-800/95 p-2 opacity-0 shadow-2xl shadow-black/50 backdrop-blur-xl transition duration-300 group-hover:-translate-y-1 group-hover:opacity-100">
                <img
                  src={item.hoverPreview.imageSrc}
                  alt={item.hoverPreview.alt}
                  className="h-48 w-full rounded-xl border border-slate-700/50 object-cover"
                  loading="lazy"
                />
                {item.hoverPreview.caption ? (
                  <p className="px-2 pb-1 pt-3 text-sm font-medium text-slate-300">
                    {item.hoverPreview.caption}
                  </p>
                ) : null}
              </div>
            ) : null}
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}
