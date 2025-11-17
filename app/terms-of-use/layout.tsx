import React from 'react'
import Navbar from '@/app/ure/navbar'
import Footer from '@/app/ure/footer'

export default function TermsOfUseLayout({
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
