"use client";

import React, { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, MapPin, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const router = useRouter()
  const [zipCode, setZipCode] = useState('')

  const fetchUserLocation = useCallback(async () => {
    try {
      const response = await fetch('/api/get-location', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      
      if (!response.ok) {
        throw new Error(`API returned ${response.status}: ${response.statusText}`)
      }
      
      const data = await response.json()
      
      if (data.zipCode) {
        setZipCode(data.zipCode)
        if (typeof window !== 'undefined') {
          localStorage.setItem('zipCode', data.zipCode)
        }
      }
    } catch {
    }
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedZipCode = localStorage.getItem('zipCode')
      if (savedZipCode) {
        setZipCode(savedZipCode)
      } else {
        fetchUserLocation()
      }
    }
  }, [fetchUserLocation])

  const handleZipCodeChange = useCallback((value: string) => {
    const cleanedValue = value.replace(/\D/g, '').slice(0, 5)
    setZipCode(cleanedValue)
    if (typeof window !== 'undefined' && cleanedValue.length === 5) {
      localStorage.setItem('zipCode', cleanedValue)
    }
  }, [])

  const handleGetQuote = useCallback(() => {
    if (zipCode && typeof window !== 'undefined') {
      localStorage.setItem('zipCode', zipCode)
    }
    router.push("/form")
  }, [zipCode, router])


  return (
    <section className="relative bg-sky-600 text-white overflow-hidden min-h-[600px] md:min-h-[700px] flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/background.png)'
        }}
      ></div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/60 to-black/70"></div>

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12 lg:py-18 relative">
        <div className="max-w-6xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-4 md:mb-8">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 md:px-5 md:py-3 rounded-full border border-white/30">
              <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
              <span className="text-xs md:text-sm">Trusted by 15,000+ American Homeowners</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-white text-center mb-4 md:mb-8 leading-tight block font-bold text-3xl sm:text-4xl md:text-6xl lg:text-7xl max-w-full md:max-w-xl xl:max-w-5xl mx-auto">
            Expert Roofing For Your Home
          </h1>

          <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-12 leading-relaxed text-center max-w-xl mx-auto">
            Quality roofing solutions trusted by thousands of American families. 
          </p>

          {/* ZIP Code Form - Compact */}
          <div className="bg-white rounded-2xl shadow-2xl mb-6 md:mb-12 max-w-2xl mx-auto overflow-hidden border border-slate-100">
            <div className="bg-linear-to-r from-sky-600 to-sky-700 px-4 py-3 md:px-6 md:py-4">
              <div className="text-center">
                <h3 className="text-white text-xl md:text-2xl lg:text-3xl font-bold mb-1">Get Your Free Quote</h3>
                <p className="text-sky-50 text-xs md:text-sm lg:text-base">Enter your ZIP code to get started</p>
              </div>
            </div>
            
            <div className="p-4 md:p-6">
              <div className="flex flex-col sm:flex-row gap-3 mb-4 md:mb-5">
                <div className="relative flex-1">
                  <label htmlFor="zip-code" className="block text-[#1e1e1e] font-semibold mb-1.5 md:mb-2 text-xs md:text-sm uppercase tracking-wide">
                    Your ZIP Code
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sky-600 pointer-events-none" />
                    <Input
                      id="zip-code"
                      type="text"
                      placeholder="12345"
                      value={zipCode}
                      onChange={(e) => handleZipCodeChange(e.target.value)}
                      className="pl-10 h-12 md:h-14 border-2 border-slate-200 focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:border-sky-500 !text-base md:!text-lg rounded-lg transition-all text-[#1e1e1e]"
                      maxLength={5}
                    />
                  </div>
                </div>
                
                <div className="flex items-end">
                  <Button 
                    onClick={handleGetQuote}
                    className="h-12 md:h-14 w-full md:w-[200px] px-6 md:px-8 bg-linear-to-r from-sky-600 to-sky-700 hover:from-sky-700 hover:to-sky-800 text-white shadow-lg text-base md:text-lg font-semibold rounded-lg hover:shadow-xl transition-all duration-200 whitespace-nowrap"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
              
              <div className="pt-4 md:pt-5 border-t border-slate-100">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="flex items-center gap-2">
                    <div className="bg-sky-50 rounded-full p-1.5">
                      <CheckCircle2 className="w-5 h-5 text-sky-600" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#1e1e1e] font-semibold text-sm">Free Inspection</span>
                      <span className="text-slate-500 text-[10px]">No cost to you</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="bg-sky-50 rounded-full p-1.5">
                      <CheckCircle2 className="w-5 h-5 text-sky-600" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#1e1e1e] font-semibold text-sm">No Obligation</span>
                      <span className="text-slate-500 text-[10px]">Zero commitment</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="bg-sky-50 rounded-full p-1.5">
                      <CheckCircle2 className="w-5 h-5 text-sky-600" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#1e1e1e] font-semibold text-sm">Fast Response</span>
                      <span className="text-slate-500 text-[10px]">Quick turnaround</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>       
        </div>
      </div>
    </section>
  );
}
