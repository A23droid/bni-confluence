"use client"

export default function ChapterPerformances() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-7xl mx-auto text-center">
        <div className="bg-gradient-to-r from-red-900/20 to-red-900/10 border border-red-900/30 rounded-xl p-8 sm:p-12">
          <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Chapter <span className="text-red-500">Performances</span>
          </h3>
          <p className="text-gray-300 text-lg sm:text-xl mt-6">Will YOUR chapter shine on stage?</p>
          <p className="text-gray-400 text-base sm:text-lg mt-2">
            Limited performance slots available — Showcase your talents!
          </p>
        </div>
      </div>
    </section>
  )
}
