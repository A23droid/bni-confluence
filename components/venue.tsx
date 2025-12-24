"use client"

export default function Venue() {
  const images = [
    "https://images.unsplash.com/photo-1519671482677-1a0c3c125d13?w=500&q=80",
    "https://images.unsplash.com/photo-1503152394-c571994d41e7?w=500&q=80",
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&q=80",
  ]

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Venue <span className="text-red-500">Location</span>
          </h3>
          <p className="text-gray-400 text-sm sm:text-base mt-4">Mayfield Estate, Kharadi, Pune</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {images.map((img, idx) => (
            <div key={idx} className="group overflow-hidden rounded-lg">
              <img
                src={img || "/placeholder.svg"}
                alt={`Venue image ${idx + 1}`}
                className="w-full h-48 sm:h-64 object-cover rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
