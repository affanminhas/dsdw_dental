"use client"
import ScrollReveal from './ScrollReveal'

const testimonials = [
  {
    name: 'Ahmed R.',
    text: 'Dr. Shayan did an amazing job with my braces. 8 months of progress and my teeth are perfectly aligned now!',
    treatment: 'Orthodontic Treatment',
    rating: 5,
  },
  {
    name: 'Fatima K.',
    text: 'Got a dental implant with the installment plan. The whole process was painless and the team was incredibly supportive.',
    treatment: 'Dental Implant',
    rating: 5,
  },
  {
    name: 'Hassan M.',
    text: 'Best dental clinic in Orangi Town! The free Wednesday check-up helped me catch an issue early. Highly recommended.',
    treatment: 'General Check-up',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-brand-orange font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-navy-800">What Our Patients Say</h2>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.12}>
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-slate-100 h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 text-brand-orange text-lg">
                  {Array.from({ length: t.rating }).map((_, j) => <span key={j}>★</span>)}
                </div>
                <p className="mt-4 text-slate-600 text-sm leading-relaxed flex-1">"{t.text}"</p>
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <div className="font-semibold text-navy-800">{t.name}</div>
                  <div className="text-xs text-brand-orange">{t.treatment}</div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
