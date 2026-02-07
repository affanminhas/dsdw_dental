import React from 'react'

const placeholders = new Array(6).fill(0)

export default function Gallery(){
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold">Gallery</h2>
      <p className="mt-2 text-slate-600">A few examples of our clinic and facilities (placeholder images).</p>

      <div className="mt-6 grid gap-4 grid-cols-2 md:grid-cols-3">
        {placeholders.map((_, i) => (
          <div key={i} className="h-36 rounded overflow-hidden glass flex items-center justify-center">
            <div className="text-slate-700">Image {i+1}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
