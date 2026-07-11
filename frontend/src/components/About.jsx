import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="py-24 px-5 md:px-8 bg-slate-50 dark:bg-navy-900">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        <Reveal className="grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=700&auto=format&fit=crop" alt="Architect and contractor reviewing building blueprint on site" className="rounded-xl h-64 object-cover w-full mt-8" />
          <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=700&auto=format&fit=crop" alt="Construction worker finishing concrete wall" className="rounded-xl h-64 object-cover w-full" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="dim-label text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">About Us</p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white mb-6">15+ Years of Turning Blueprints into Buildings</h2>
          <p className="text-slate-600 dark:text-slate-300 mb-8">
            Since 2009, Ashfaque construction has delivered homes, offices and renovation projects across Motihari and Bihar.
            We run every project on one principle — the person who quotes the price is the person accountable for the result.
          </p>
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            <div className="bg-white dark:bg-navy-800 p-5 rounded-xl shadow-sm">
              <h3 className="font-semibold text-navy-900 dark:text-white mb-1">Our Mission</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Deliver durable, on-budget construction with transparent communication at every stage.</p>
            </div>
            <div className="bg-white dark:bg-navy-800 p-5 rounded-xl shadow-sm">
              <h3 className="font-semibold text-navy-900 dark:text-white mb-1">Our Vision</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Be Motihari's most trusted contractor for families and businesses building for the long term.</p>
            </div>
          </div>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-slate-700 dark:text-slate-200"><span className="w-2 h-2 rounded-full bg-brand-orange" />Fixed-price quotes, no hidden costs</li>
            <li className="flex items-center gap-3 text-slate-700 dark:text-slate-200"><span className="w-2 h-2 rounded-full bg-brand-orange" />In-house engineers, electricians & plumbers</li>
            <li className="flex items-center gap-3 text-slate-700 dark:text-slate-200"><span className="w-2 h-2 rounded-full bg-brand-orange" />Site photo updates every week</li>
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
