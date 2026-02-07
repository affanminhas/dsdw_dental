"use client"
import ScrollReveal from './ScrollReveal'

const stats = [
  { value: '5000+', label: 'Happy Patients' },
  { value: '9+', label: 'Services Offered' },
  { value: '2', label: 'Expert Doctors' },
  { value: '7', label: 'Days a Week' },
]

const reasons = [
  { icon: '🏆', title: 'Obsessed With Quality', desc: 'We use only premium materials including Turkish dental implants.' },
  { icon: '💰', title: 'Affordable Plans', desc: 'Easy installment plans and regular discounts up to 30% off.' },
  { icon: '🕐', title: 'Flexible Hours', desc: 'Open daily 10 AM–2 PM & 4 PM–10 PM. Free check-ups every Wednesday.' },
  { icon: '🛡️', title: 'Complete Care', desc: 'From pediatric dentistry to advanced implants — all under one roof.' },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-brand-orange font-semibold text-sm uppercase tracking-wider">Why DSDW</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-navy-800">Why Choose Us?</h2>
          </div>
        </ScrollReveal>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <ScrollReveal key={s.label} delay={i * 0.1}>
              <div className="text-center p-6 bg-navy-800 rounded-2xl text-white shadow-lg">
                <div className="text-3xl md:text-4xl font-extrabold text-brand-orange">{s.value}</div>
                <div className="mt-2 text-sm text-white/70">{s.label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Reasons */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <ScrollReveal key={r.title} delay={i * 0.1}>
              <div className="text-center p-6">
                <div className="text-4xl mb-3">{r.icon}</div>
                <h3 className="font-semibold text-navy-800">{r.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{r.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
