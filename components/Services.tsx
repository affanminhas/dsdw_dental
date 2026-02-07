import React from 'react'
import ScrollReveal from './ScrollReveal'

const services = [
  { icon: '🪥', title: 'Scaling & Polishing', desc: 'Professional cleaning to remove plaque, tartar and stains for healthy, bright teeth.' },
  { icon: '🦷', title: 'Root Canal Treatment', desc: 'Painless endodontic care to save infected teeth and relieve pain.' },
  { icon: '😁', title: 'Orthodontic Treatment', desc: 'Braces, aligners and bite correction for a perfectly aligned smile.' },
  { icon: '👑', title: 'Crown & Bridge', desc: 'Durable restorative solutions for missing or damaged teeth.' },
  { icon: '👶', title: 'Pediatric Dentistry', desc: 'Gentle, friendly dental care specially designed for children.' },
  { icon: '✨', title: 'Teeth Whitening', desc: 'Advanced whitening treatments for a brighter, confident smile.' },
  { icon: '🔩', title: 'Dental Implants', desc: 'Premium Turkish dental implants with installment plans. Missing a tooth? Get your confidence back!' },
  { icon: '🔄', title: 'Teeth Transplant', desc: 'Advanced tooth repositioning and implant-supported transplant solutions.' },
  { icon: '🩺', title: 'Free Check-Up', desc: 'Free dental check-up every Wednesday. Walk in or book ahead!' },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-brand-orange font-semibold text-sm uppercase tracking-wider">What We Offer</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-navy-800">Our Dental Services</h2>
            <p className="mt-4 text-slate-600">Comprehensive dental care with modern equipment and a gentle approach. From routine check-ups to advanced implant solutions.</p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.08}>
              <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-brand-orange/30 hover:-translate-y-1 cursor-pointer h-full">
                <div className="w-14 h-14 rounded-xl bg-navy-800/5 group-hover:bg-brand-orange/10 flex items-center justify-center text-2xl transition-colors">
                  {s.icon}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy-800 group-hover:text-brand-orange transition-colors">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
