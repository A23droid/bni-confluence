"use client"

export default function Agenda() {
  return (
    <section id="agenda" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h3 className="text-2xl font-bold text-white sm:text-4xl md:text-5xl">
            Proposed <span className="text-red-500">Agenda</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          <div className="bg-gradient-to-br from-gray-900 to-black border border-red-900/30 p-5 sm:p-6 md:p-8 rounded-xl animate-fadeInLeft hover:border-red-500/50 transition">
            <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-red-500 mb-3 sm:mb-4 md:mb-6">Day 1</h4>
            <p className="text-gray-400 text-xs sm:text-sm mb-4 font-semibold uppercase tracking-wide">
              Open to Outsiders
            </p>
            <ul className="space-y-3 sm:space-y-4 text-gray-300 text-sm sm:text-base">
              <li className="flex items-start gap-3">
                <span className="text-red-500 flex-shrink-0 mt-0.5">→</span>
                <span>Speed Networking Sessions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 flex-shrink-0 mt-0.5">→</span>
                <span>Keynote Presentations</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 flex-shrink-0 mt-0.5">→</span>
                <span>Industry Panel Discussions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 flex-shrink-0 mt-0.5">→</span>
                <span>1-on-1 Arena Meetings</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 flex-shrink-0 mt-0.5">→</span>
                <span>Stall Visits & Reveals</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black border border-red-900/30 p-5 sm:p-6 md:p-8 rounded-xl animate-fadeInRight hover:border-red-500/50 transition">
            <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-red-500 mb-3 sm:mb-4 md:mb-6">Day 2</h4>
            <p className="text-gray-400 text-xs sm:text-sm mb-4 font-semibold uppercase tracking-wide">Members Only</p>
            <ul className="space-y-3 sm:space-y-4 text-gray-300 text-sm sm:text-base">
              <li className="flex items-start gap-3">
                <span className="text-red-500 flex-shrink-0 mt-0.5">→</span>
                <span>Keynote Presentations</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 flex-shrink-0 mt-0.5">→</span>
                <span>Expert Panel Discussions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 flex-shrink-0 mt-0.5">→</span>
                <span>Awards Gala Night</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 flex-shrink-0 mt-0.5">→</span>
                <span>Chapter Performances</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 flex-shrink-0 mt-0.5">→</span>
                <span>Vendor Empanelment</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
