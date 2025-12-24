"use client"

import { useState } from "react"

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-red-900/30 shadow-lg backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 md:py-5 flex items-center justify-between">
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <h1 className="text-base sm:text-lg md:text-xl font-bold text-white font-heading">CONFLUENCE</h1>
          <span className="text-xs text-red-500 font-semibold">2026</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#why-attend" className="text-gray-400 hover:text-red-500 transition text-sm font-medium">
            Why Attend
          </a>
          <a href="#agenda" className="text-gray-400 hover:text-red-500 transition text-sm font-medium">
            Agenda
          </a>
          <a href="#opportunities" className="text-gray-400 hover:text-red-500 transition text-sm font-medium">
            Opportunities
          </a>
        </nav>

        {/* CTA Button - hidden on mobile, shown on sm and up */}
        <button className="hidden sm:block bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 md:px-8 py-2.5 md:py-3 rounded-lg text-sm md:text-base font-bold transition transform hover:scale-105 shadow-lg hover:shadow-red-600/20 active:scale-95 flex-shrink-0">
          REGISTER
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-gray-300 hover:text-white transition p-2 -mr-2"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-red-900/30 bg-black/95 backdrop-blur">
          <nav className="px-4 py-4 space-y-3">
            <a
              href="#why-attend"
              className="block text-gray-300 hover:text-red-500 transition text-sm font-medium py-2"
            >
              Why Attend
            </a>
            <a href="#agenda" className="block text-gray-300 hover:text-red-500 transition text-sm font-medium py-2">
              Agenda
            </a>
            <a
              href="#opportunities"
              className="block text-gray-300 hover:text-red-500 transition text-sm font-medium py-2"
            >
              Opportunities
            </a>
            <button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-3 rounded-lg font-bold transition mt-4 active:scale-95">
              REGISTER NOW
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
