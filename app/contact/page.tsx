import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Chatbot from '../../components/Chatbot'

export default function ContactPage() {
  return (
    <main className="bg-slate-50 min-h-screen">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-br from-navy-800 to-navy-900 pt-28 pb-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white">Contact Us</h1>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">We'd love to hear from you. Reach out for appointments, queries, or just to say hello!</p>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-8 pb-20">
        <div className="grid gap-6 md:grid-cols-3">

          {/* Contact Cards */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-3">📞</div>
            <h3 className="font-semibold text-navy-800">Phone Numbers</h3>
            <div className="mt-3 space-y-2 text-sm">
              <a href="tel:03432968466" className="block text-brand-orange hover:underline font-medium">0343-2968466</a>
              <a href="tel:03132862959" className="block text-brand-orange hover:underline font-medium">0313-2862959</a>
              <a href="tel:03132044751" className="block text-brand-orange hover:underline font-medium">0313-2044751</a>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-3">📍</div>
            <h3 className="font-semibold text-navy-800">Location</h3>
            <p className="mt-3 text-sm text-slate-600">1st Floor, LS-38 14/A, Sector 14, Near Meezan Bank, Orangi Town, Karachi, Pakistan 75800</p>
            <div className="mt-3 text-sm">
              <span className="text-brand-orange font-medium">🕐 10 AM–2 PM & 4 PM–10 PM Daily</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-3">🌐</div>
            <h3 className="font-semibold text-navy-800">Social & Online</h3>
            <div className="mt-3 space-y-2 text-sm">
              <a href="mailto:dsdwdentalhospital@gmail.com" className="block text-brand-orange hover:underline">✉️ dsdwdentalhospital@gmail.com</a>
              <a href="https://www.facebook.com/DSDWdentalhospital" target="_blank" className="block text-brand-orange hover:underline">📘 Facebook /DSDWdentalhospital</a>
              <a href="https://instagram.com/dsdw_dentalhospital" target="_blank" className="block text-brand-orange hover:underline">📸 Instagram @dsdw_dentalhospital</a>
              <a href="https://wa.me/923432968466" target="_blank" className="block text-brand-orange hover:underline">💬 WhatsApp</a>
            </div>
          </div>
        </div>

        {/* Map + Form */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Map placeholder */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-navy-100 h-64 flex items-center justify-center">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.0!2d67.0!3d24.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDU0JzAwLjAiTiA2N8KwMDAnMDAuMCJF!5e0!3m2!1sen!2s!4v1"
                width="100%" height="100%" style={{ border: 0, minHeight: '256px' }} allowFullScreen loading="lazy"
              />
            </div>
            <div className="p-4 text-sm text-slate-600">
              📍 Orangi Town Sector 14, Near Meezan Bank, Karachi
            </div>
          </div>

          {/* Message form */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-navy-800 mb-4">Send Us a Message</h3>
            <form className="space-y-4">
              <input className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-orange" placeholder="Your Name" />
              <input className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-orange" placeholder="Phone or Email" />
              <textarea className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-orange" placeholder="Your message..." rows={4} />
              <button className="w-full py-3 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold rounded-xl transition-colors shadow-lg">
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
      <Chatbot />
    </main>
  )
}
