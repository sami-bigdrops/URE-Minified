import React from 'react'
import Navbar from '@/app/ure/navbar'
import Footer from '@/app/ure/footer'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Thank You | United Roofing Experts',
}

export default function ThankYouLayout({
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
