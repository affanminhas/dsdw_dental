import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Chatbot from '../../components/Chatbot'

export default function SettingsPage() {
  return (
    <main className="bg-slate-50 min-h-screen">
      <Navbar />

      <div className="bg-gradient-to-br from-navy-800 to-navy-900 pt-28 pb-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white">Settings</h1>
          <p className="mt-4 text-white/60">Presentation mode and configuration options.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-8 pb-20">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 max-w-2xl mx-auto">
          <h3 className="text-lg font-semibold text-navy-800 mb-4">⚙️ Presentation Controls</h3>
          <div className="space-y-4">
            <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 cursor-pointer hover:bg-navy-50 transition-colors">
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-brand-orange" />
              <div>
                <div className="text-sm font-medium text-navy-800">Enable animated transitions</div>
                <div className="text-xs text-slate-500">Scroll reveal and page transition animations</div>
              </div>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 cursor-pointer hover:bg-navy-50 transition-colors">
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-brand-orange" />
              <div>
                <div className="text-sm font-medium text-navy-800">Show sample booked slots</div>
                <div className="text-xs text-slate-500">Display demo pre-booked slots in appointments</div>
              </div>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 cursor-pointer hover:bg-navy-50 transition-colors">
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-brand-orange" />
              <div>
                <div className="text-sm font-medium text-navy-800">Enable chatbot</div>
                <div className="text-xs text-slate-500">Show floating chat assistant</div>
              </div>
            </label>
          </div>
        </div>
      </div>

      <Footer />
      <Chatbot />
    </main>
  )
}
