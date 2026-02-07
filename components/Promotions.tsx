"use client"
import ScrollReveal from './ScrollReveal'

const promos = [
  {
    badge: '🔥 Limited Offer',
    title: 'Flat 30% OFF on All Dental Procedures',
    desc: 'Morning patients only — 11:00 AM to 3:00 PM. Don\'t miss this opportunity!',
    color: 'from-brand-orange to-brand-orange-dark',
  },
  {
    badge: '🦷 Implant Plan',
    title: 'Dental Implant — Easy Installment',
    desc: '₨40,000 down payment + 3 monthly installments of ₨11,666. Includes consultation, X-rays, premium Turkish implant, and follow-up care.',
    color: 'from-navy-700 to-navy-900',
  },
  {
    badge: '🆓 Every Wednesday',
    title: 'Free Dental Check-Up',
    desc: 'Walk in every Wednesday for a free comprehensive dental check-up. No appointment needed!',
    color: 'from-emerald-600 to-emerald-800',
  },
]

export default function Promotions() {
  return (
    <section className="py-20 bg-navy-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 bg-brand-orange rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-brand-orange font-semibold text-sm uppercase tracking-wider">Special Offers</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white">Current Promotions</h2>
            <p className="mt-4 text-white/60">Take advantage of our current deals and special offers.</p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {promos.map((p, i) => (
            <ScrollReveal key={p.title} delay={i * 0.12}>
              <div className={`bg-gradient-to-br ${p.color} rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform duration-300 h-full`}>
                <span className="inline-block px-3 py-1 bg-white/20 text-xs font-semibold rounded-full mb-4">{p.badge}</span>
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mt-3 text-sm text-white/80 leading-relaxed">{p.desc}</p>
                <a href="/appointments" className="inline-block mt-5 px-5 py-2 bg-white text-navy-800 text-sm font-semibold rounded-full hover:bg-white/90 transition-colors">
                  Book Now →
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
