import React from "react";
import Link from "next/link";

const collections = [
  {
    id: 1,
    name: "Engine Parts",
    description: "High-performance pistons, crankshafts, and engine components",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80",
    itemCount: 234,
    slug: "engine-parts",
  },
  {
    id: 2,
    name: "Transmission Systems",
    description: "Gear sets, clutches, and drivetrain components",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80",
    itemCount: 189,
    slug: "transmission",
  },
  {
    id: 3,
    name: "Brake Systems",
    description: "Rotors, pads, calipers, and hydraulic brake parts",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=600&q=80",
    itemCount: 156,
    slug: "brake-systems",
  },
  {
    id: 4,
    name: "Suspension & Steering",
    description: "Shocks, struts, control arms, and steering components",
    image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=600&q=80",
    itemCount: 201,
    slug: "suspension-steering",
  },
  {
    id: 5,
    name: "Electrical Components",
    description: "Alternators, starters, sensors, and wiring harnesses",
    image: "https://images.unsplash.com/photo-1581092160607-ee67e4e2b5e5?auto=format&fit=crop&w=600&q=80",
    itemCount: 312,
    slug: "electrical",
  },
  {
    id: 6,
    name: "Hydraulic Parts",
    description: "Pumps, valves, hoses, and hydraulic cylinders",
    image: "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=600&q=80",
    itemCount: 178,
    slug: "hydraulic",
  },
  {
    id: 7,
    name: "Bearings & Seals",
    description: "Ball bearings, roller bearings, and gasket sets",
    image: "https://images.unsplash.com/photo-1533749047139-189de3cf06d3?auto=format&fit=crop&w=600&q=80",
    itemCount: 267,
    slug: "bearings-seals",
  },
  {
    id: 8,
    name: "Fasteners & Hardware",
    description: "Bolts, nuts, washers, and specialty fasteners",
    image: "https://images.unsplash.com/photo-1581094478619-03b6f9a52994?auto=format&fit=crop&w=600&q=80",
    itemCount: 445,
    slug: "fasteners",
  },
];

export default function Collection() {
  return (
    <section className="w-full bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            Browse By Category
          </p>
          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            Our Collections
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Explore our comprehensive range of premium mechanical parts and
            industrial components, organized by category for easy browsing.
          </p>
        </header>

        {/* Collections Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.slug}`}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {/* Item Count Badge */}
                <span className="absolute right-3 top-3 rounded-full bg-[#0b2d39] px-3 py-1 text-xs font-semibold text-white">
                  {collection.itemCount} items
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#0b2d39] transition-colors">
                  {collection.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {collection.description}
                </p>
                <div className="mt-4 flex items-center text-sm font-medium text-[#0b2d39]">
                  <span>View Collection</span>
                  <svg
                    className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 rounded-2xl bg-[#0b2d39] px-8 py-12 text-center text-white">
          <h2 className="text-3xl font-semibold">
            Can't Find What You're Looking For?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Our team of experts can help you source specialty parts and custom
            components. Get in touch with us for personalized assistance.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0b2d39] transition hover:bg-white/90">
              Contact Support
            </button>
            <button className="rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Request Custom Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
