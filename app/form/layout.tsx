import React from 'react'
import type { Metadata } from 'next'
import Navbar from '@/app/ure/navbar'
import Footer from '@/app/ure/footer'

export const metadata: Metadata = {
  title: 'Form | United Roofing Experts',
  icons: {
    icon: [
      { url: '/favicon.webp', type: 'image/webp', sizes: 'any' },
    ],
    shortcut: '/favicon.webp',
    apple: '/favicon.webp',
  },
}

export default function FormLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  )
}

