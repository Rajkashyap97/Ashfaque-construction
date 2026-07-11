import { contactInfo } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300 pt-16 pb-8 px-5 md:px-8 blueprint-grid">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 mb-10">
        <div>
          <p className="text-white font-bold text-lg mb-3">Ashfaque <span className="text-brand-orange">Construction</span></p>
          <p className="text-sm text-slate-400">Building homes and businesses across Patna & Bihar since 2009.</p>
          <div className="flex gap-3 mt-5">
            {['Facebook', 'Instagram', 'YouTube'].map((label) => (
              <a key={label} href="#" aria-label={label} className="w-9 h-9 rounded-full bg-white/5 hover:bg-brand-orange flex items-center justify-center transition text-xs">
                {label[0]}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Quick Links</p>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="#about" className="hover:text-brand-orange">About Us</a></li>
            <li><a href="#services" className="hover:text-brand-orange">Services</a></li>
            <li><a href="#projects" className="hover:text-brand-orange">Projects</a></li>
            <li><a href="#faq" className="hover:text-brand-orange">FAQ</a></li>
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Services</p>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>House Construction</li>
            <li>Commercial Construction</li>
            <li>Renovation & Interiors</li>
            <li>Plumbing & Electrical</li>
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Contact</p>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>{contactInfo.city}</li>
            <li>{contactInfo.phone}</li>
            <li>{contactInfo.email}</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-6 text-xs text-slate-500 text-center">
        © {new Date().getFullYear()} Ashfaque Construction. All rights reserved.
      </div>
    </footer>
  )
}
