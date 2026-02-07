import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.svg" alt="DSDW" className="h-12 w-12 rounded-full" />
              <div>
                <div className="text-lg font-bold">DSDW</div>
                <div className="text-xs text-white/50">Obsessed With Quality</div>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">Dr. Shayan & Dr. Waqas Dental Hospital. Modern dentistry with patient-first care in Karachi.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-brand-orange font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <Link href="/" className="block text-white/60 hover:text-brand-orange transition-colors">Home</Link>
              <Link href="/#services" className="block text-white/60 hover:text-brand-orange transition-colors">Services</Link>
              <Link href="/appointments" className="block text-white/60 hover:text-brand-orange transition-colors">Appointments</Link>
              <Link href="/contact" className="block text-white/60 hover:text-brand-orange transition-colors">Contact</Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-brand-orange font-semibold mb-4">Services</h4>
            <div className="space-y-2 text-sm text-white/60">
              <div>Dental Implants</div>
              <div>Orthodontics</div>
              <div>Root Canal</div>
              <div>Teeth Whitening</div>
              <div>Crown & Bridge</div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-brand-orange font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-white/60">
              <div className="flex items-start gap-2">
                <span>📍</span>
                <span>1st Floor, LS-38 14/A, Sector 14, Near Meezan Bank, Orangi Town, Karachi 75800</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:03432968466" className="hover:text-brand-orange transition-colors">0343-2968466</a>
              </div>
              <div className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:03132862959" className="hover:text-brand-orange transition-colors">0313-2862959</a>
              </div>
              <div className="flex items-center gap-2">
                <span>✉️</span>
                <a href="mailto:dsdwdentalhospital@gmail.com" className="hover:text-brand-orange transition-colors">dsdwdentalhospital@gmail.com</a>
              </div>
              <div className="flex items-center gap-2">
                <span>🕐</span>
                <span>10 AM–2 PM & 4 PM–10 PM Daily</span>
              </div>
            </div>

            {/* Social */}
            <div className="mt-4 flex gap-3">
              <a href="https://www.facebook.com/DSDWdentalhospital" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-colors text-lg">f</a>
              <a href="https://instagram.com/dsdw_dentalhospital" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-colors text-lg">📷</a>
              <a href="https://wa.me/923432968466" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-colors text-lg">💬</a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-white/40">
          © {new Date().getFullYear()} DSDW Dental Hospital — Dr. Shayan & Dr. Waqas. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
