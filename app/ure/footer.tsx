import React from 'react'
import Image from 'next/image'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center gap-6 max-w-4xl mx-auto">
          <div className="footer-logo">
            <Image 
              src="/logo.webp" 
              alt="United Roofing Experts" 
              width={200} 
              height={60}
              className="w-32 md:w-40 h-auto"
            />
          </div>
          
          <div className="footer-links flex flex-row items-center justify-center gap-4 md:gap-6">
            <a 
              href="/privacy-policy" 
              className="text-[#1e1e1e] text-sm md:text-base hover:text-sky-600 transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <span className="text-slate-300">•</span>
            <a 
              href="/terms-of-use" 
              className="text-[#1e1e1e] text-sm md:text-base hover:text-sky-600 transition-colors duration-200"
            >
              Terms of Use
            </a>
            <span className="text-slate-300">•</span>
            <a 
              href="#" 
              className="text-[#1e1e1e] text-sm md:text-base hover:text-sky-600 transition-colors duration-200"
            >
              Unsubscribe
            </a>
          </div>
          
          <div className="copyright text-center pt-4 border-t border-slate-200 w-full">
            <p className="text-slate-600 text-xs md:text-sm">
              &copy; {currentYear} United Roofing Experts. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
