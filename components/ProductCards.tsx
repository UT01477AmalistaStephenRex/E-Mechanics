import React from "react";

const products = [
  {
    id: 1,
    name: "Minimalist Sneakers",
    description: "Breathable, lightweight, everyday comfort.",
    price: "$120",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1528702748617-c64d49f918af?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Leather Satchel",
    description: "Premium full-grain leather with smart storage.",
    price: "$220",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Classic Wristwatch",
    description: "Automatic movement with sapphire crystal.",
    price: "$360",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Smart Bluetooth Speaker",
    description: "360° sound with 12-hour battery life.",
    price: "$180",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
  },
];

export default function ProductCards() {
  return (
    <section className="w-full bg-white py-12">
      <div className="mx-auto max-w-6xl px-4">
        <header className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-center sm:text-left">
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
              Featured Products
            </p>
            <h2 className="text-3xl font-semibold text-gray-900">
              Curated Picks For You
            </h2>
            <p className="text-gray-500">
              Discover our handpicked selection of best sellers with premium craftsmanship and timeless design.
            </p>
          </div>

          <button className="inline-flex items-center justify-center rounded-full bg-[#0b2d39] px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#093043]">
            View All
          </button>
        </header>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.id}
              className="group rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-square overflow-hidden rounded-t-2xl">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#0b2d39] px-3 py-1 text-xs font-medium text-white">
                  New
                </span>
              </div>

              <div className="flex flex-col gap-3 p-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500">{product.description}</p>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-xl font-bold text-gray-900">
                    {product.price}
                  </p>
                  <p className="text-sm text-yellow-500">
                    {"★".repeat(Math.floor(product.rating))}
                    {"☆".repeat(5 - Math.floor(product.rating))}
                    <span className="ml-1 text-gray-500">({product.rating})</span>
                  </p>
                </div>

                <button className="mt-2 rounded-full border border-[#0b2d39] px-4 py-2 text-sm font-medium text-[#0b2d39] transition hover:bg-[#0b2d39] hover:text-white">
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
