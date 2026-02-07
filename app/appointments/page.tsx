"use client"
import React, { useState, useMemo } from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Chatbot from '../../components/Chatbot'

const SLOT_HOURS = [
  { time: '10:00 AM', hour: 10 },
  { time: '11:00 AM', hour: 11 },
  { time: '12:00 PM', hour: 12 },
  { time: '1:00 PM', hour: 13 },
  { time: '4:00 PM', hour: 16 },
  { time: '5:00 PM', hour: 17 },
  { time: '6:00 PM', hour: 18 },
  { time: '7:00 PM', hour: 19 },
  { time: '8:00 PM', hour: 20 },
  { time: '9:00 PM', hour: 21 },
]

// demo pre-booked slots
const DEMO_BOOKED = ['2026-02-09-10', '2026-02-09-16', '2026-02-10-11', '2026-02-10-17', '2026-02-11-12', '2026-02-12-18']

function formatDateKey(d: Date, hour: number) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}-${hour}`
}

function getDaysArray(start: Date, count: number) {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return d
  })
}

export default function AppointmentsPage() {
  const [booked, setBooked] = useState<Set<string>>(new Set(DEMO_BOOKED))
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', notes: '' })
  const [step, setStep] = useState<'select' | 'form' | 'done'>('select')

  const days = useMemo(() => getDaysArray(new Date(), 14), [])

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  function handleBook() {
    if (!form.name || !form.phone) return alert('Please fill in your name and phone number.')
    if (!selectedSlot) return
    setBooked(prev => new Set([...prev, selectedSlot]))
    setStep('done')
  }

  return (
    <main className="bg-slate-50 min-h-screen">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-br from-navy-800 to-navy-900 pt-28 pb-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white">Book Your Appointment</h1>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">Select a date and time slot. Already booked slots are shown in red. Choose an available slot and fill in your details.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-8 pb-20">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          {/* Progress bar */}
          <div className="flex border-b border-slate-100">
            {['Select Slot', 'Your Details', 'Confirmed'].map((label, i) => (
              <div key={label} className={`flex-1 py-4 text-center text-sm font-medium transition-colors ${
                (i === 0 && step === 'select') || (i === 1 && step === 'form') || (i === 2 && step === 'done')
                  ? 'bg-brand-orange text-white'
                  : i < (['select', 'form', 'done'].indexOf(step))
                    ? 'bg-brand-orange/20 text-brand-orange-dark'
                    : 'text-slate-400'
              }`}>
                {label}
              </div>
            ))}
          </div>

          {step === 'select' && (
            <div className="p-6 md:p-8">
              {/* Date picker */}
              <h3 className="text-lg font-semibold text-navy-800 mb-4">📅 Select a Date</h3>
              <div className="flex gap-3 overflow-x-auto pb-4">
                {days.map(d => {
                  const isSelected = d.toDateString() === selectedDate.toDateString()
                  const isToday = d.toDateString() === new Date().toDateString()
                  return (
                    <button
                      key={d.toISOString()}
                      onClick={() => { setSelectedDate(d); setSelectedSlot(null) }}
                      className={`flex-shrink-0 w-20 py-3 rounded-xl text-center transition-all ${
                        isSelected
                          ? 'bg-navy-800 text-white shadow-lg scale-105'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <div className="text-xs font-medium">{dayNames[d.getDay()]}</div>
                      <div className="text-2xl font-bold mt-1">{d.getDate()}</div>
                      <div className="text-xs">{monthNames[d.getMonth()]}</div>
                      {isToday && <div className="mt-1 w-1.5 h-1.5 bg-brand-orange rounded-full mx-auto" />}
                    </button>
                  )
                })}
              </div>

              {/* Time slots */}
              <h3 className="text-lg font-semibold text-navy-800 mt-6 mb-4">🕐 Available Time Slots</h3>

              {/* Morning */}
              <div className="mb-4">
                <div className="text-sm text-slate-500 mb-2 font-medium">Morning Session (10 AM – 2 PM)</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {SLOT_HOURS.filter(s => s.hour < 14).map(s => {
                    const key = formatDateKey(selectedDate, s.hour)
                    const isBooked = booked.has(key)
                    const isSelected = selectedSlot === key
                    return (
                      <button
                        key={key}
                        disabled={isBooked}
                        onClick={() => setSelectedSlot(key)}
                        className={`py-3 rounded-xl text-sm font-medium transition-all ${
                          isBooked
                            ? 'bg-red-50 text-red-400 cursor-not-allowed border border-red-100 line-through'
                            : isSelected
                              ? 'bg-brand-orange text-white shadow-lg scale-105'
                              : 'bg-slate-50 hover:bg-navy-50 text-slate-700 border border-slate-200'
                        }`}
                      >
                        {s.time}
                        {isBooked && <div className="text-[10px] mt-0.5">Booked</div>}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Evening */}
              <div>
                <div className="text-sm text-slate-500 mb-2 font-medium">Evening Session (4 PM – 10 PM)</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {SLOT_HOURS.filter(s => s.hour >= 14).map(s => {
                    const key = formatDateKey(selectedDate, s.hour)
                    const isBooked = booked.has(key)
                    const isSelected = selectedSlot === key
                    return (
                      <button
                        key={key}
                        disabled={isBooked}
                        onClick={() => setSelectedSlot(key)}
                        className={`py-3 rounded-xl text-sm font-medium transition-all ${
                          isBooked
                            ? 'bg-red-50 text-red-400 cursor-not-allowed border border-red-100 line-through'
                            : isSelected
                              ? 'bg-brand-orange text-white shadow-lg scale-105'
                              : 'bg-slate-50 hover:bg-navy-50 text-slate-700 border border-slate-200'
                        }`}
                      >
                        {s.time}
                        {isBooked && <div className="text-[10px] mt-0.5">Booked</div>}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Legend */}
              <div className="mt-6 flex gap-6 text-xs text-slate-500">
                <div className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-slate-50 border border-slate-200" /> Available</div>
                <div className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-brand-orange" /> Selected</div>
                <div className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-red-50 border border-red-100" /> Booked</div>
              </div>

              <button
                disabled={!selectedSlot}
                onClick={() => setStep('form')}
                className={`mt-8 w-full py-4 rounded-xl font-semibold text-white transition-all ${selectedSlot ? 'bg-navy-800 hover:bg-navy-700 shadow-lg' : 'bg-slate-300 cursor-not-allowed'}`}
              >
                Continue →
              </button>
            </div>
          )}

          {step === 'form' && (
            <div className="p-6 md:p-8 max-w-xl mx-auto">
              <h3 className="text-lg font-semibold text-navy-800 mb-6">📋 Your Details</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-orange" placeholder="Enter your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
                  <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-orange" placeholder="03XX-XXXXXXX" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email (Optional)</label>
                  <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-orange" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Notes (Optional)</label>
                  <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-orange" rows={3} placeholder="Any specific concerns or requests..." />
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button onClick={() => setStep('select')} className="px-6 py-3 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors">
                  ← Back
                </button>
                <button onClick={handleBook} className="flex-1 py-3 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold rounded-xl transition-colors shadow-lg">
                  Confirm Booking ✓
                </button>
              </div>
            </div>
          )}

          {step === 'done' && (
            <div className="p-6 md:p-12 text-center">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl font-bold text-navy-800">Appointment Booked!</h3>
              <p className="mt-3 text-slate-600">Your appointment has been confirmed. We'll see you at DSDW Dental Hospital!</p>
              <div className="mt-6 inline-block bg-navy-50 rounded-xl p-6 text-left text-sm">
                <div className="text-navy-800 font-semibold mb-2">Booking Summary:</div>
                <div className="text-slate-600">👤 {form.name}</div>
                <div className="text-slate-600">📞 {form.phone}</div>
                <div className="text-slate-600">📅 Slot: {selectedSlot}</div>
              </div>
              <div className="mt-8 flex justify-center gap-4">
                <a href="/" className="px-6 py-3 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">Back to Home</a>
                <button onClick={() => { setStep('select'); setSelectedSlot(null); setForm({ name: '', phone: '', email: '', notes: '' }) }} className="px-6 py-3 bg-navy-800 text-white rounded-xl hover:bg-navy-700">Book Another</button>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
      <Chatbot />
    </main>
  )
}
