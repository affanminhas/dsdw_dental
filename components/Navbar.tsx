"use client"
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  const links = [
    { href: '/', label: 'Home' },
    { href: '/#services', label: 'Services' },
    { href: '/#team', label: 'Doctors' },
    { href: '/appointments', label: 'Appointments' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.svg" alt="DSDW" className="h-12 w-12 rounded-full object-cover" />
          <div className="leading-tight">
            <div className={`text-lg font-bold transition-colors ${scrolled ? 'text-navy-800' : 'text-white'}`}>DSDW</div>
            <div className={`text-[10px] transition-colors ${scrolled ? 'text-slate-500' : 'text-white/80'}`}>Obsessed With Quality</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <Link key={l.href} href={l.href} className={`text-sm font-medium transition-colors hover:text-brand-orange ${scrolled ? 'text-navy-800' : 'text-white'}`}>
              {l.label}
            </Link>
          ))}
          <Link href="/appointments" className="px-5 py-2 bg-brand-orange text-white text-sm font-semibold rounded-full hover:bg-brand-orange-dark transition-colors shadow-lg">
            Book Now
          </Link>
        </nav>

        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-1.5 z-[60]">
          <span className={`w-6 h-0.5 transition-all duration-300 ${scrolled ? 'bg-navy-800' : 'bg-white'} ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-6 h-0.5 transition-all duration-300 ${scrolled ? 'bg-navy-800' : 'bg-white'} ${open ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-0.5 transition-all duration-300 ${scrolled ? 'bg-navy-800' : 'bg-white'} ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden fixed inset-0 bg-navy-900/95 backdrop-blur-lg flex flex-col items-center justify-center gap-8 z-50">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-2xl font-semibold text-white hover:text-brand-orange transition-colors">
              {l.label}
            </Link>
          ))}
          <Link href="/appointments" onClick={() => setOpen(false)} className="px-8 py-3 bg-brand-orange text-white text-lg font-semibold rounded-full">
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  )
}
