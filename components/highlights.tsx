"use client"

export default function Highlights() {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16 animate-fadeInUp">
          <h3 className="text-2xl font-bold text-white mb-3 sm:text-4xl md:text-5xl">
            5,000+ <span className="text-red-500">Visitors</span>
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 md:grid-cols-3">
          <div className="bg-gray-900/50 backdrop-blur border border-red-900/20 rounded-lg p-4 sm:p-5 md:p-6 hover:border-red-500/30 transition">
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-red-500">1,000+</p>
            <p className="text-gray-400 text-xs sm:text-sm mt-2 md:mt-3">BNI Members</p>
          </div>
          <div className="bg-gray-900/50 backdrop-blur border border-red-900/20 rounded-lg p-4 sm:p-5 md:p-6 hover:border-red-500/30 transition">
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-red-500">120+</p>
            <p className="text-gray-400 text-xs sm:text-sm mt-2 md:mt-3">Stalls</p>
          </div>
          <div className="bg-gray-900/50 backdrop-blur border border-red-900/20 rounded-lg p-4 sm:p-5 md:p-6 col-span-2 md:col-span-1 hover:border-red-500/30 transition">
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-red-500">2 Days</p>
            <p className="text-gray-400 text-xs sm:text-sm mt-2 md:mt-3">Mega Experience</p>
          </div>
        </div>

        <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-8 sm:mt-10 md:mt-12 text-center px-2">
          Open to Non-BNI Businesses — Your event, organized by the community, for the community
        </p>
      </div>
    </section>
  )
}
