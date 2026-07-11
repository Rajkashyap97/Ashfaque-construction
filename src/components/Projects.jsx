import Reveal from './Reveal'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-5 md:px-8 bg-slate-50 dark:bg-navy-900">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <p className="dim-label text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Our Projects</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white">Recent Work Across Bihar</h2>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.1} className="card-hover group relative rounded-2xl overflow-hidden shadow-sm">
              <img src={p.img} alt={`${p.title} - completed construction project by `} className="w-full h-64 object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white font-semibold">{p.title}</h3>
                <p className="dim-label text-xs text-slate-300 mt-1">{p.loc} · {p.year}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
