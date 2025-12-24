"use client"

export default function WhyAttend() {
  const benefits = [
    {
      title: "Speed Networking",
      items: ["Access Serious Buyers", "Find Referral Partners", "Massive Visibility"],
    },
    {
      title: "Business Growth",
      items: ["Vendor Empanelment", "Learning Sessions", "High-Intent Conversations"],
    },
    {
      title: "Exclusive Access",
      items: ["Open to All Sectors", "Member Benefits: ₹199", "Guest Passes Available"],
    },
  ]

  return (
    <section id="why-attend" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h3 className="text-2xl font-bold text-white mb-1 sm:text-4xl md:text-5xl">
            Why Attend <span className="text-red-500">Confluence?</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-gray-900 to-black border border-red-900/30 hover:border-red-500/50 rounded-xl p-5 sm:p-6 md:p-8 transition transform hover:scale-105 hover:shadow-lg hover:shadow-red-600/20 animate-fadeInUp"
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-4 md:mb-5">{benefit.title}</h4>
              <ul className="space-y-2.5 sm:space-y-3 text-gray-400 text-sm md:text-base">
                {benefit.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 sm:gap-3">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0 mt-1.5"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
