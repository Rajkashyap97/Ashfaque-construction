import { useRef, useState, useCallback } from 'react'
import Reveal from './Reveal'

export default function BeforeAfter() {
  const wrapRef = useRef(null)
  const [pct, setPct] = useState(50)
  const dragging = useRef(false)

  const setFromClientX = useCallback((clientX) => {
    const rect = wrapRef.current.getBoundingClientRect()
    let p = ((clientX - rect.left) / rect.width) * 100
    p = Math.max(0, Math.min(100, p))
    setPct(p)
  }, [])

  return (
    <section className="py-24 px-5 md:px-8 bg-white dark:bg-navy-800/40">
      <Reveal className="max-w-5xl mx-auto text-center mb-12">
        <p className="dim-label text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Renovation in Action</p>
        <h2 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white">Drag to See the Transformation</h2>
      </Reveal>
      <Reveal delay={0.1} className="max-w-4xl mx-auto">
        <div
          ref={wrapRef}
          className="ba-slider-wrap aspect-[16/9]"
          onMouseDown={() => (dragging.current = true)}
          onMouseUp={() => (dragging.current = false)}
          onMouseLeave={() => (dragging.current = false)}
          onMouseMove={(e) => dragging.current && setFromClientX(e.clientX)}
          onTouchStart={() => (dragging.current = true)}
          onTouchEnd={() => (dragging.current = false)}
          onTouchMove={(e) => dragging.current && setFromClientX(e.touches[0].clientX)}
          onClick={(e) => setFromClientX(e.clientX)}
        >
          <img
            src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1400&auto=format&fit=crop"
            alt="Renovated modern living room after renovation"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="ba-after" style={{ width: `${pct}%` }}>
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop"
              alt="Old living room before renovation"
              className="absolute inset-0 h-full object-cover"
              style={{ width: '100vw', maxWidth: '800px' }}
            />
          </div>
          <div className="ba-handle" style={{ left: `${pct}%` }} />
          <span className="absolute top-4 left-4 bg-navy-900/80 text-white text-xs px-3 py-1 rounded-full dim-label">BEFORE</span>
          <span className="absolute top-4 right-4 bg-brand-orange/90 text-white text-xs px-3 py-1 rounded-full dim-label">AFTER</span>
        </div>
      </Reveal>
    </section>
  )
}
