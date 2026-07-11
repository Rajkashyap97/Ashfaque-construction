import Reveal from './Reveal'
import { testimonials } from '../data/content'

function Stars({ count }) {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`w-4 h-4 ${i < count ? 'text-brand-orange' : 'text-slate-300 dark:text-slate-600'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 15l-5.878 3.09L5.4 11.545.522 7.41l6.14-.892L10 1l3.338 5.518 6.14.892-4.878 4.135 1.278 6.545z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-24 px-5 md:px-8 bg-slate-50 dark:bg-navy-900">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="dim-label text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white">What Our Clients Say</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1} className="bg-white dark:bg-navy-800 rounded-2xl p-7 shadow-sm border border-slate-100 dark:border-white/5">
              <Stars count={t.stars} />
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-6">"{t.text}"</p>
              <p className="font-semibold text-navy-900 dark:text-white text-sm">{t.name}</p>
              <p className="text-xs text-slate-400">{t.role}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
