import './globals.css'
import React from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'DSDW — Dental Hospital',
  description: 'Dr. Shayan & Dr. Waqas — DSDW Dental Hospital',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  )
}
