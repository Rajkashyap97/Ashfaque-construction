import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Process from './components/Process'
import BeforeAfter from './components/BeforeAfter'
import Testimonials from './components/Testimonials'
import Gallery from './components/Gallery'
import Calculator from './components/Calculator'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem('vn-theme') === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('vn-theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="bg-white dark:bg-navy-900 text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <Navbar dark={dark} setDark={setDark} />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Process />
      <BeforeAfter />
      <Testimonials />
      <Gallery />
      <Calculator />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
