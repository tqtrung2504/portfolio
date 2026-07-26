import { motion } from 'framer-motion'
import type { HeroData } from '../types'

interface HeroProps {
  data: HeroData
}

export function Hero({ data }: HeroProps) {
  return (
    <section
      id="home"
      className="grid gap-10 overflow-hidden pb-16 pt-10 md:grid-cols-[1.4fr_1fr] md:items-center md:pb-20"
    >
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p className="section-subtitle">{data.greeting}</p>
        <h1 className="gradient-text mt-3 text-5xl font-black leading-[1.1] md:text-[4rem] lg:text-[4rem]">
          {data.name}
        </h1>
        <h2 className="mt-4 text-2xl font-bold text-slate-200 md:text-3xl">{data.role}</h2>
        {data.summary ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">{data.summary}</p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-2">
          {data.highlights.map((highlight) => (
            <span
              key={highlight}
              className="rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-sm font-medium text-sky-300 shadow-[0_0_10px_rgba(14,165,233,0.1)] transition-all hover:bg-sky-500/20"
            >
              {highlight}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="secondary-btn">
            {data.secondaryCta}
          </a>
        </div>
      </motion.div>

      <motion.div
        className="animate-fade-up flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      >
        <div className="animate-float relative">
          <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 opacity-20 blur-2xl" />
          <img
            src="/images/profile-avatar.jpeg"
            alt={`Ảnh đại diện của ${data.name}`}
            className="relative h-64 w-64 rounded-full border border-slate-700 object-cover object-top shadow-2xl shadow-sky-900/40"
            loading="lazy"
          />
        </div>
      </motion.div>
    </section>
  )
}
