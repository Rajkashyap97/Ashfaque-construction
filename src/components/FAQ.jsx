import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from './Reveal'
import { faqs } from '../data/content'

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null)

  return (
    <section id="faq" className="py-24 px-5 md:px-8 bg-slate-50 dark:bg-navy-900">
      <div className="max-w-3xl mx-auto">
        <Reveal className="text-center mb-14">
          <p className="dim-label text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white">Common Questions</h2>
        </Reveal>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={(i % 4) * 0.08} className="bg-white dark:bg-navy-800 rounded-xl border border-slate-100 dark:border-white/5 overflow-hidden">
              <button
                className="w-full flex items-center justify-between text-left px-6 py-4 font-medium text-navy-900 dark:text-white"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
              >
                {f.q}
                <motion.svg
                  animate={{ rotate: openIdx === i ? 180 : 0 }}
                  className="w-4 h-4 flex-shrink-0"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </motion.svg>
              </button>
              <AnimatePresence initial={false}>
                {openIdx === i && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 overflow-hidden"
                  >
                    <p className="pb-4 text-sm text-slate-500 dark:text-slate-400">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
