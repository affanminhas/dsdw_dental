"use client"
import React, { useState } from 'react'

export default function AppointmentForm({ onBooked }: { onBooked: (s: string) => void }){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [datetime, setDatetime] = useState('')

  function submit(e: React.FormEvent){
    e.preventDefault()
    if(!name || !datetime) return alert('Please enter name and select slot')
    onBooked(datetime)
    alert('Appointment reserved (demo): ' + datetime)
    setName(''); setEmail(''); setDatetime('')
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <label className="block">
        <div className="text-sm">Name</div>
        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 border rounded" placeholder="Full name" />
      </label>

      <label className="block">
        <div className="text-sm">Email / Phone</div>
        <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border rounded" placeholder="Email or phone" />
      </label>

      <label className="block">
        <div className="text-sm">Select slot</div>
        <input type="datetime-local" value={datetime} onChange={(e) => setDatetime(e.target.value)} className="w-full p-3 border rounded" />
      </label>

      <div className="flex items-center gap-3">
        <button className="px-4 py-2 bg-primary text-white rounded">Reserve</button>
        <button type="button" onClick={() => { setDatetime('') }} className="px-4 py-2 border rounded">Clear</button>
      </div>
    </form>
  )
}
