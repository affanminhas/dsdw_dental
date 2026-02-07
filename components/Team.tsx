import React from 'react'
import ScrollReveal from './ScrollReveal'

const doctors = [
  {
    name: 'Dr. Safia Shayan',
    title: 'Lead Orthodontist & Surgeon',
    bio: 'Expert in orthodontic treatment, dental bonding, and cosmetic dentistry. Known for exceptional patient care and precision work.',
    specialties: ['Orthodontics', 'Dental Bonding', 'Cosmetic Dentistry'],
  },
  {
    name: 'Dr. Waqas',
    title: 'Senior Implantologist',
    bio: 'Specialist in dental implants, restorative dentistry, and emergency care. Pioneer of affordable implant solutions with installment plans.',
    specialties: ['Dental Implants', 'Root Canal', 'Crown & Bridge'],
  },
]

export default function Team() {
  return (
    <section id="team" className="py-20">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-brand-orange font-semibold text-sm uppercase tracking-wider">Our Experts</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-navy-800">Meet Your Doctors</h2>
            <p className="mt-4 text-slate-600">Experienced clinicians focused on your comfort, confidence, and dental health.</p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {doctors.map((d, i) => (
            <ScrollReveal key={d.name} delay={i * 0.15} direction={i === 0 ? 'right' : 'left'}>
              <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100">
                {/* Gradient header */}
                <div className="h-32 bg-gradient-to-br from-navy-800 to-navy-600 relative">
                  <div className="absolute inset-0 bg-[url('/logo.svg')] bg-no-repeat bg-center opacity-10" />
                  <div className="absolute -bottom-12 left-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-orange to-brand-orange-dark flex items-center justify-center text-white text-3xl font-bold shadow-lg border-4 border-white">
                      {d.name.split(' ').pop()?.charAt(0)}
                    </div>
                  </div>
                </div>

                <div className="pt-16 pb-6 px-6">
                  <h3 className="text-xl font-bold text-navy-800">{d.name}</h3>
                  <p className="text-brand-orange font-medium text-sm">{d.title}</p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{d.bio}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {d.specialties.map(s => (
                      <span key={s} className="px-3 py-1 bg-navy-50 text-navy-700 text-xs font-medium rounded-full">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
