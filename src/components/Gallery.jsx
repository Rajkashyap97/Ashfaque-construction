import Reveal from './Reveal'
import { galleryImgs } from '../data/content'

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-5 md:px-8 bg-white dark:bg-navy-800/40">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="dim-label text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Gallery</p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white">Sites, Structures & Finished Spaces</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImgs.map((g, i) => (
            <Reveal key={g} delay={(i % 4) * 0.08} className="overflow-hidden rounded-xl group">
              <img src={g} alt={`Construction and interior gallery image ${i + 1}`} className="w-full h-40 md:h-52 object-cover group-hover:scale-110 transition duration-500" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
