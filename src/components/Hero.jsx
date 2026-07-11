import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

function useCounter(target, start) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!start) return
    let cur = 0
    const step = Math.max(1, Math.round(target / 60))
    const t = setInterval(() => {
      cur += step
      if (cur >= target) { cur = target; clearInterval(t) }
      setVal(cur)
    }, 25)
    return () => clearInterval(t)
  }, [start, target])
  return val
}

export default function Hero() {
  const [inView, setInView] = useState(true)
  const years = useCounter(15, inView)
  const projectsCount = useCounter(320, inView)
  const happy = useCounter(98, inView)

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-navy-900 blueprint-grid overflow-hidden pt-16">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/40 via-navy-900/80 to-navy-900" />
      <div className="absolute -right-32 top-24 w-[520px] h-[520px] rounded-full bg-brand-orange/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-12 items-center py-20">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="dim-label text-brand-orange text-xs md:text-sm tracking-[0.3em] uppercase mb-4">Ashfaque Construction . EST. 2009 · Motihari, Bihar</p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.1] mb-6">
            Building Dreams<br /> with <span className="text-brand-orange">Quality</span> &amp; Trust
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-xl mb-8">
            Ashfaque construction turns blueprints into homes and commercial spaces built to last — end-to-end construction, renovation and interiors, managed by one accountable team from foundation to handover.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="bg-brand-orange hover:bg-brand-orangeDark text-white font-semibold px-7 py-3.5 rounded-full transition shadow-lg shadow-brand-orange/20">Get Free Estimate</a>
            <a href="tel:+91 731 978 9753" className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-semibold px-7 py-3.5 rounded-full transition">Call Now</a>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-14 max-w-md">
            <div>
              <p className="dim-label text-3xl font-bold text-white">{years}</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider mt-1">Years Exp.</p>
            </div>
            <div>
              <p className="dim-label text-3xl font-bold text-white">{projectsCount}</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider mt-1">Projects Done</p>
            </div>
            <div>
              <p className="dim-label text-3xl font-bold text-white">{happy}%</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider mt-1">Happy Clients</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop"
              alt="Construction site with workers building a modern house structure"
              className="w-full h-[420px] md:h-[520px] object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white dark:bg-navy-800 rounded-xl shadow-xl p-5 flex items-center gap-4">
            <div className="bg-brand-orange/10 p-3 rounded-lg">
              <svg className="w-6 h-6 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <p className="font-bold text-navy-900 dark:text-white text-sm">ISO Certified Quality</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Materials & Workmanship</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
