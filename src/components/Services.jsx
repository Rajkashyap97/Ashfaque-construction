import Reveal from './Reveal'
import { services } from '../data/content'

export default function Services() {
  return (
    <section id="services" className="py-24 px-5 md:px-8 bg-white dark:bg-navy-800/40">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="dim-label text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white">Everything Your Building Needs, One Team</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 0.08} className="card-hover bg-white dark:bg-navy-800 border border-slate-100 dark:border-white/5 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d={s.icon} />
                </svg>
              </div>
              <h3 className="font-semibold text-navy-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
