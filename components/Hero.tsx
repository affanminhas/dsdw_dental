"use client"
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MDiv: any = motion.div
const MH1: any = motion.h1
const MP: any = motion.p

const slides = [
  {
    title: 'Your Smile Is Our Priority',
    subtitle: 'Dr. Shayan & Dr. Waqas Dental Hospital',
    desc: 'Comprehensive dental care with modern techniques. Obsessed with quality.',
    gradient: 'from-navy-900 via-navy-800 to-navy-700',
  },
  {
    title: 'Dental Implant Solutions',
    subtitle: 'Missing a Tooth? Get Your Confidence Back!',
    desc: 'Premium Turkish Dental Implants with easy installment plans. Free consultation available.',
    gradient: 'from-navy-800 via-navy-700 to-brand-orange/20',
  },
  {
    title: 'Flat 30% OFF',
    subtitle: 'On All Dental Procedures',
    desc: 'Morning patients only — 11:00 AM to 3:00 PM. Book your slot today!',
    gradient: 'from-brand-orange-dark via-navy-800 to-navy-900',
  },
  {
    title: 'Free Dental Check-Up',
    subtitle: 'Every Wednesday',
    desc: 'Orangi Town Sector 14, Near Meezan Bank. Timing: 11 AM – 11 PM.',
    gradient: 'from-navy-700 via-navy-900 to-navy-800',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setCurrent(p => (p + 1) % slides.length), 5000)
    return () => clearInterval(timer)
  }, [])

  const slide = slides[current]

  return (
    <section className="relative w-full h-[100vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <MDiv
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} flex items-center`}
        >
          {/* Decorative elements */}
          <div className="absolute top-20 right-10 w-72 h-72 bg-brand-orange/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

          {/* Tooth pattern bg */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {Array.from({ length: 20 }).map((_, i) => (
                <text key={i} x={(i % 5) * 25} y={Math.floor(i / 5) * 30 + 15} fontSize="8" fill="white">🦷</text>
              ))}
            </svg>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl">
              <MDiv initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
                <span className="inline-block px-4 py-1.5 bg-brand-orange/20 border border-brand-orange/40 text-brand-orange-light text-sm font-medium rounded-full mb-6">
                  ✨ DSDW Dental Hospital — Karachi
                </span>
              </MDiv>

              <MH1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }} className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
                {slide.title}
              </MH1>

              <MDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }}>
                <p className="mt-4 text-xl md:text-2xl text-brand-orange-light font-semibold">{slide.subtitle}</p>
                <p className="mt-3 text-lg text-white/70 max-w-xl">{slide.desc}</p>
              </MDiv>

              <MDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }} className="mt-8 flex flex-wrap gap-4">
                <a href="/appointments" className="px-8 py-4 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold rounded-full transition-all shadow-lg shadow-brand-orange/30 hover:shadow-xl hover:scale-105">
                  📅 Book Appointment
                </a>
                <a href="tel:03432968466" className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all">
                  📞 Call: 0343-2968466
                </a>
              </MDiv>

              {/* Hours badge */}
              <MDiv initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.5 }} className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full text-white/80 text-sm">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Open Daily: 10 AM – 2 PM &amp; 4 PM – 10 PM
              </MDiv>
            </div>
          </div>
        </MDiv>
      </AnimatePresence>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} className={`w-3 h-3 rounded-full transition-all ${i === current ? 'bg-brand-orange w-8' : 'bg-white/40 hover:bg-white/60'}`} />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 z-20 animate-bounce text-white/60">
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
      </div>
    </section>
  )
}
