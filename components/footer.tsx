"use client"

export default function Footer() {
  return (
    <footer className="py-12 sm:py-16 px-4 sm:px-6 text-center bg-black border-t border-red-900/30">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <p className="text-gray-400 text-sm sm:text-base mb-2">For Stalls, Sponsorships & Partnerships:</p>
          <p className="text-white text-lg sm:text-xl font-bold">
            Dipesh Solanki — <span className="text-red-500">99607 06607</span>
          </p>
        </div>
        <div className="pt-6 border-t border-red-900/30">
          <button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 sm:px-12 py-3 rounded-lg font-bold transition transform hover:scale-105">
            THIS IS YOUR EVENT — JOIN US!
          </button>
        </div>
        <p className="text-gray-500 text-xs sm:text-sm mt-8">© 2026 BNI Confluence. All rights reserved.</p>
      </div>
    </footer>
  )
}
