"use client"
import Link from 'next/link'
import ScrollReveal from './ScrollReveal'

export default function CTABanner() {
  return (
    <section className="py-20 bg-gradient-to-r from-navy-800 via-navy-700 to-navy-800 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-brand-orange/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white">Ready for Your Best Smile?</h2>
            <p className="mt-4 text-lg text-white/70">Book your appointment today and experience world-class dental care at DSDW.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/appointments" className="px-8 py-4 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold rounded-full transition-all shadow-lg shadow-brand-orange/30 hover:scale-105">
                📅 Schedule Appointment
              </Link>
              <a href="tel:03432968466" className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all">
                📞 0343-2968466
              </a>
              <a href="tel:03132862959" className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all">
                📞 0313-2862959
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
