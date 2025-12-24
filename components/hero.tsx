"use client"

export default function Hero() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center text-center overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(20,0,0,0.75) 100%), url(https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80)",
      }}
    >
      <div className="relative z-10 w-full px-4 py-16 sm:py-20 md:py-0 flex flex-col items-center justify-center min-h-screen max-w-4xl mx-auto animate-fadeInUp">
        <h2 className="text-3xl leading-tight font-extrabold text-white mb-3 sm:text-5xl sm:mb-4 md:text-7xl md:mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600 block">
            CONFLUENCE
          </span>
          <span className="text-lg font-light text-gray-200 mt-2 sm:text-2xl md:text-4xl">2026</span>
        </h2>

        <p className="text-base text-gray-300 mb-4 sm:text-lg sm:mb-5 md:text-xl md:mb-6 max-w-2xl px-2">
          Bigger Than Ever. More Opportunities.
        </p>

        <div className="space-y-1.5 mb-6 sm:space-y-2 sm:mb-8 md:mb-10 text-gray-400 text-xs sm:text-sm md:text-base px-2">
          <p>21st & 22nd January 2026</p>
          <p>Mayfield Estate, Kharadi, Pune</p>
          <p>By the Members, For the Members</p>
        </div>

        <button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 rounded-lg text-base sm:text-lg font-bold shadow-xl transition transform hover:scale-105 hover:shadow-red-600/30 active:scale-95">
          REGISTER NOW
        </button>
      </div>
    </section>
  )
}
