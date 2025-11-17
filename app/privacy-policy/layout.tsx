import React from 'react'
import Navbar from '@/app/ure/navbar'
import Footer from '@/app/ure/footer'

export default function PrivacyPolicyLayout({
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
