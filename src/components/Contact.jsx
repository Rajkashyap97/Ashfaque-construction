import { useState } from 'react'
import Reveal from './Reveal'
import { contactInfo } from '../data/content'

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

const initialForm = { name: '', phone: '', email: '', service: 'House Construction', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 px-5 md:px-8 bg-white dark:bg-navy-800/40">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14">
        <Reveal>
          <p className="dim-label text-brand-orange text-xs tracking-[0.3em] uppercase mb-3">Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white mb-6">Let's Plan Your Project</h2>
          <p className="text-slate-600 dark:text-slate-300 mb-8">Share your requirement and we'll get back within 24 hours with a free site visit slot.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input required name="name" value={form.name} onChange={handleChange} type="text" placeholder="Full Name"
                className="bg-slate-100 dark:bg-navy-900 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange" />
              <input required name="phone" value={form.phone} onChange={handleChange} type="tel" placeholder="Phone Number"
                className="bg-slate-100 dark:bg-navy-900 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange" />
            </div>
            <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email Address"
              className="w-full bg-slate-100 dark:bg-navy-900 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange" />
            <select name="service" value={form.service} onChange={handleChange}
              className="w-full bg-slate-100 dark:bg-navy-900 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange">
              <option>House Construction</option>
              <option>Commercial Construction</option>
              <option>Renovation</option>
              <option>Interior Design</option>
              <option>Other</option>
            </select>
            <textarea name="message" value={form.message} onChange={handleChange} rows="4" placeholder="Tell us about your project"
              className="w-full bg-slate-100 dark:bg-navy-900 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange" />
            <button type="submit" disabled={status === 'sending'}
              className="bg-brand-orange hover:bg-brand-orangeDark disabled:opacity-60 text-white font-semibold px-8 py-3.5 rounded-full transition w-full sm:w-auto">
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'success' && <p className="text-sm text-green-600 dark:text-green-400 pt-1">Thanks! We'll contact you within 24 hours.</p>}
            {status === 'error' && <p className="text-sm text-red-500 pt-1">Something went wrong — please call us directly, or make sure the backend server is running.</p>}
          </form>

          <div className="grid sm:grid-cols-3 gap-4 mt-10">
            <a href={`tel:${contactInfo.phoneRaw}`} className="flex flex-col gap-1 bg-slate-50 dark:bg-navy-900 rounded-xl p-4 hover:shadow-md transition">
              <span className="text-xs text-slate-400">Call</span>
              <span className="font-semibold text-navy-900 dark:text-white text-sm">{contactInfo.phone}</span>
            </a>
            <a href={`https://wa.me/${contactInfo.phoneRaw}`} target="_blank" rel="noreferrer" className="flex flex-col gap-1 bg-slate-50 dark:bg-navy-900 rounded-xl p-4 hover:shadow-md transition">
              <span className="text-xs text-slate-400">WhatsApp</span>
              <span className="font-semibold text-navy-900 dark:text-white text-sm">Chat with Us</span>
            </a>
            <a href={`mailto:${contactInfo.email}`} className="flex flex-col gap-1 bg-slate-50 dark:bg-navy-900 rounded-xl p-4 hover:shadow-md transition">
              <span className="text-xs text-slate-400">Email</span>
              <span className="font-semibold text-navy-900 dark:text-white text-sm break-all">{contactInfo.email}</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl overflow-hidden shadow-lg h-full min-h-[420px]">
            <iframe title="Ashfaque Construction office location map" src="https://www.google.com/maps?q=Motihari,Bihar&output=embed" className="w-full h-full min-h-[420px] border-0" loading="lazy" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
