"use client"

export default function Opportunities() {
  const opportunities = [
    {
      title: "Exhibition Stalls",
      price: "₹25,000 Early / ₹35,000 Regular",
      desc: "Category-exclusive stalls • Only 11 Early Bird left!",
    },
    {
      title: "Professional Zone",
      price: "₹20,000/table",
      desc: "Consultants, Doctors, CAs • High-ticket services",
    },
    {
      title: "F&B Zone",
      price: "Premium Pricing",
      desc: "Limited cuisines • Only 6 slots left!",
    },
    {
      title: "Digital Banner",
      price: "₹10,000 Early Bird",
      desc: "8ft×8ft screens • Plays 4 times hourly",
    },
    {
      title: "Sponsorships",
      price: "Custom Packages",
      desc: "Title, Co-Sponsor & Associate opportunities",
    },
    {
      title: "Chapter Performances",
      price: "Limited Slots",
      desc: "Showcase your chapter • Reserved spots",
    },
  ]

  return (
    <section id="opportunities" className="py-16 sm:py-20 px-4 sm:px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Participation <span className="text-red-500">Opportunities</span>
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {opportunities.map((opp, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-gray-900 to-black border border-red-900/30 hover:border-red-500/50 p-6 sm:p-8 rounded-xl transition transform hover:scale-105 hover:shadow-lg hover:shadow-red-600/20 animate-fadeInUp"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <h4 className="text-lg sm:text-xl font-bold text-red-500 mb-3">{opp.title}</h4>
              <p className="text-white font-semibold mb-3 text-sm sm:text-base">{opp.price}</p>
              <p className="text-gray-400 text-sm">{opp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
