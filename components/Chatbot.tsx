"use client"
import { useState, useRef, useEffect } from 'react'

interface Message {
  role: 'user' | 'bot'
  text: string
}

const faq: { keywords: string[]; answer: string }[] = [
  { keywords: ['hello', 'hi', 'hey', 'salam', 'assalam'], answer: 'Hello! Welcome to DSDW Dental Hospital. How can I help you today? You can ask about our services, timings, prices, or book an appointment.' },
  { keywords: ['hours', 'timing', 'time', 'open', 'close', 'schedule'], answer: 'We are open daily:\n🕐 Morning: 10:00 AM – 2:00 PM\n🕐 Evening: 4:00 PM – 10:00 PM\n📅 Free check-up every Wednesday!' },
  { keywords: ['address', 'location', 'where', 'direction', 'orangi'], answer: '📍 1st Floor, LS-38 14/A, Sector 14, Near Meezan Bank, Orangi Town, Karachi, Pakistan 75800' },
  { keywords: ['phone', 'call', 'number', 'contact', 'whatsapp'], answer: '📞 Phone: 0343-2968466\n📞 Phone: 0313-2862959\n✉️ Email: dsdwdentalhospital@gmail.com\n📸 Instagram: @dsdw_dentalhospital' },
  { keywords: ['implant', 'missing tooth', 'transplant'], answer: '🦷 Dental Implant Package:\n• ₨40,000 down payment\n• 3 monthly installments of ₨11,666\n• Includes: Specialist Consultation, X-Rays, Premium Turkish Implant, Follow-up Care\n\nCurrently 30% OFF! Book now.' },
  { keywords: ['price', 'cost', 'fee', 'charges', 'payment', 'installment'], answer: '💰 We offer affordable dental care with easy installment plans! Currently running:\n• 30% OFF on all procedures (morning patients)\n• 20% discount on all dental procedures\n• Easy 3-month installment plans for implants\n\nCall 0343-2968466 for exact pricing.' },
  { keywords: ['service', 'treatment', 'offer', 'provide', 'do you'], answer: 'We offer:\n🪥 Scaling & Polishing\n🦷 Root Canal Treatment\n😁 Orthodontic Treatment (Braces)\n👑 Crown & Bridge\n👶 Pediatric Dentistry\n✨ Teeth Whitening\n🔩 Dental Implants\n🔄 Teeth Transplant\n🩺 Free Check-ups (Wednesday)' },
  { keywords: ['appointment', 'book', 'reserve', 'slot'], answer: '📅 You can book an appointment:\n1. Through our website: /appointments\n2. Call: 0343-2968466\n3. WhatsApp: 0343-2968466\n\nWould you like me to redirect you to the booking page?' },
  { keywords: ['braces', 'orthodon', 'align'], answer: '😁 Our orthodontic services include braces and aligners. Dr. Shayan specializes in orthodontic treatment with excellent results. We\'ve helped many patients achieve perfectly aligned smiles!' },
  { keywords: ['root canal', 'rct'], answer: '🦷 Root canal treatment is one of our specialties. We use modern techniques for painless treatment. The procedure saves your natural tooth and relieves pain.' },
  { keywords: ['whitening', 'white teeth', 'bright'], answer: '✨ We offer professional teeth whitening treatments for a brighter, more confident smile. Safe and effective results!' },
  { keywords: ['child', 'kid', 'pediatric', 'baby'], answer: '👶 Our pediatric dentistry services provide gentle, friendly dental care designed specifically for children. We make dental visits fun and comfortable!' },
  { keywords: ['discount', 'offer', 'deal', 'promo'], answer: '🔥 Current offers:\n• FLAT 30% OFF on all dental procedures (morning patients, 11 AM – 3 PM)\n• 20% discount on all procedures\n• Free dental check-up every Wednesday\n• Easy installment plans for implants' },
  { keywords: ['doctor', 'dr', 'dentist', 'who'], answer: '👨‍⚕️ Our team:\n• Dr. Safia Shayan — Lead Orthodontist & Surgeon (specializes in braces, bonding, cosmetic dentistry)\n• Dr. Waqas — Senior Implantologist (specializes in implants, root canal, crown & bridge)' },
  { keywords: ['wednesday', 'free check', 'checkup'], answer: '🆓 Every Wednesday we offer FREE dental check-ups! No appointment needed — just walk in. Location: Orangi Town Sector 14, Near Meezan Bank.' },
  { keywords: ['thank', 'thanks', 'shukriya'], answer: 'You\'re welcome! 😊 Feel free to ask anything else. We\'re here to help you achieve your best smile! 🦷' },
]

function getBotResponse(input: string): string {
  const lower = input.toLowerCase()
  for (const f of faq) {
    if (f.keywords.some(k => lower.includes(k))) return f.answer
  }
  return 'I\'m sorry, I didn\'t quite understand that. You can ask me about:\n• Our services\n• Timings & location\n• Prices & offers\n• Booking an appointment\n• Our doctors\n\nOr call us at 0343-2968466 for immediate assistance!'
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'Hello! 👋 Welcome to DSDW Dental Hospital. How can I help you today?' },
  ])
  const [input, setInput] = useState('')
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function send() {
    if (!input.trim()) return
    const userMsg: Message = { role: 'user', text: input.trim() }
    setMessages(p => [...p, userMsg])
    setInput('')

    setTimeout(() => {
      const botMsg: Message = { role: 'bot', text: getBotResponse(userMsg.text) }
      setMessages(p => [...p, botMsg])
    }, 600)
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-brand-orange hover:bg-brand-orange-dark text-white rounded-full shadow-2xl shadow-brand-orange/30 flex items-center justify-center text-2xl transition-all hover:scale-110"
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col animate-bounce-in" style={{ height: '500px' }}>
          {/* Header */}
          <div className="bg-gradient-to-r from-navy-800 to-navy-700 rounded-t-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center text-white font-bold">D</div>
            <div>
              <div className="text-white font-semibold text-sm">DSDW Assistant</div>
              <div className="text-white/60 text-xs flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full" /> Online
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line ${
                  m.role === 'user'
                    ? 'bg-brand-orange text-white rounded-br-md'
                    : 'bg-slate-100 text-slate-800 rounded-bl-md'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick replies */}
          <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
            {['Services', 'Timings', 'Prices', 'Book'].map(q => (
              <button key={q} onClick={() => { setInput(q); }} className="whitespace-nowrap px-3 py-1 bg-navy-50 text-navy-700 text-xs rounded-full hover:bg-navy-100 transition-colors">
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-slate-100">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2.5 border border-slate-200 rounded-full text-sm focus:outline-none focus:border-brand-orange"
              />
              <button onClick={send} className="w-10 h-10 bg-brand-orange text-white rounded-full flex items-center justify-center hover:bg-brand-orange-dark transition-colors">
                ➤
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
