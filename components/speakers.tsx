"use client"

export default function Speakers() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-black">
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8">
          Keynotes & <span className="text-red-500">Panels</span>
        </h3>
        <div className="bg-gradient-to-br from-gray-900 to-black border border-red-900/30 rounded-xl p-6 sm:p-8 max-w-2xl mx-auto">
          <p className="text-gray-300 text-base sm:text-lg mb-4">
            <span className="font-bold text-white">Proposed Speaker:</span> Narendra Goidani
          </p>
          <p className="text-red-500 font-semibold mb-4">Topic: Living with Swag</p>
          <p className="text-gray-400 text-sm">+ Industry Leaders & AI Experts</p>
        </div>
      </div>
    </section>
  )
}
