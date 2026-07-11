import Reveal from './Reveal'
import { processSteps } from '../data/content'

export default function Process() {
  return (
    <section id="process" className="py-24 px-5 md:px-8 bg-navy-900 blueprint-grid text-white">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="dim-label text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Our Process</p>
          <h2 className="text-3xl md:text-4xl font-bold">Five Stages, Foundation to Handover</h2>
        </Reveal>
        <div className="grid md:grid-cols-5 gap-8 relative">
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-white/15" />
          {processSteps.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.1} className="relative text-center">
              <div className={`dim-label w-16 h-16 mx-auto rounded-full border flex items-center justify-center font-bold text-lg mb-5 relative z-10 ${i === processSteps.length - 1 ? 'bg-brand-orange border-brand-orange text-white' : 'bg-navy-800 border-brand-orange text-brand-orange'}`}>
                {step.num}
              </div>
              <h3 className="font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-slate-400">{step.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
