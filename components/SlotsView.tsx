"use client"
import React from 'react'

export default function SlotsView({ reservedSlots, onReserve }: { reservedSlots: string[]; onReserve: (s: string) => void }){
  // Simple demo slots for presentation (next 5 days at fixed times)
  const base = new Date()
  base.setHours(9,0,0,0)
  const slots: string[] = []
  for(let d=0; d<5; d++){
    for(const hour of [9,11,14,16]){
      const sd = new Date(base)
      sd.setDate(base.getDate() + d)
      sd.setHours(hour)
      slots.push(sd.toISOString())
    }
  }

  return (
    <div>
      <h3 className="text-lg font-semibold">Available Slots</h3>
      <div className="mt-4 grid gap-2">
        {slots.map(s => {
          const taken = reservedSlots.includes(s)
          const label = new Date(s).toLocaleString()
          return (
            <div key={s} className={`p-3 rounded flex items-center justify-between ${taken ? 'bg-red-100 text-red-800' : 'bg-white'}`}>
              <div>{label}</div>
              <button disabled={taken} onClick={() => onReserve(s)} className={`px-3 py-1 rounded ${taken ? 'opacity-50' : 'bg-primary text-white'}`}>{taken ? 'Reserved' : 'Reserve'}</button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
