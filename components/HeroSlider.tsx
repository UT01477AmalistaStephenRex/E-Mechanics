"use client";

import React from "react";
import { useEffect, useState } from "react";

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[65vh] overflow-hidden bg-[#0b2d39]">
      {/* Slide 1 */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          activeSlide === 0 ? "z-10 opacity-100" : "z-0 opacity-0"
        }`}
      >
        <img
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1600&q=80"
          alt="Engine Parts"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2d39]/90 via-[#0b2d39]/60 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col justify-center gap-4 px-6 py-10 sm:px-12 lg:px-24 text-white">
          <p className="text-xs uppercase tracking-[0.5em] text-white/60">
            Industrial Supply
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Precision Engine Components
          </h2>
          <p className="max-w-2xl text-base text-white/80 sm:text-lg">
            OEM-grade pistons, crankshafts, and cam kits ready to ship
            worldwide.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="rounded-full bg-white px-6 py-2 text-sm font-semibold text-[#0b2d39] transition hover:bg-white/90">
              Shop Engine Parts
            </button>
            <button className="rounded-full border border-white/70 px-6 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
              View Specs
            </button>
          </div>
        </div>
      </div>

      {/* Slide 2 */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          activeSlide === 1 ? "z-10 opacity-100" : "z-0 opacity-0"
        }`}
      >
        <img
          src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=1600&q=80"
          alt="Transmission"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2d39]/90 via-[#0b2d39]/60 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col justify-center gap-4 px-6 py-10 sm:px-12 lg:px-24 text-white">
          <p className="text-xs uppercase tracking-[0.5em] text-white/60">
            Industrial Supply
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Heavy-Duty Transmission Systems
          </h2>
          <p className="max-w-2xl text-base text-white/80 sm:text-lg">
            Gear sets and clutch assemblies engineered for maximum torque and
            durability.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="rounded-full bg-white px-6 py-2 text-sm font-semibold text-[#0b2d39] transition hover:bg-white/90">
              Browse Transmission
            </button>
            <button className="rounded-full border border-white/70 px-6 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
              Request a Quote
            </button>
          </div>
        </div>
      </div>

      {/* Slide 3 */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          activeSlide === 2 ? "z-10 opacity-100" : "z-0 opacity-0"
        }`}
      >
        <img
          src="https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=1600&q=80"
          alt="Hydraulics"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2d39]/90 via-[#0b2d39]/60 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col justify-center gap-4 px-6 py-10 sm:px-12 lg:px-24 text-white">
          <p className="text-xs uppercase tracking-[0.5em] text-white/60">
            Industrial Supply
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Hydraulic & Pneumatic Solutions
          </h2>
          <p className="max-w-2xl text-base text-white/80 sm:text-lg">
            Valve blocks, hoses, and fittings built to withstand extreme
            pressure cycles.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="rounded-full bg-white px-6 py-2 text-sm font-semibold text-[#0b2d39] transition hover:bg-white/90">
              Explore Hydraulics
            </button>
            <button className="rounded-full border border-white/70 px-6 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
              Download Catalog
            </button>
          </div>
        </div>
      </div>

      {/* Dot Navigation */}
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2 z-20">
        <button
          onClick={() => setActiveSlide(0)}
          className={`h-2.5 w-2.5 rounded-full transition ${
            activeSlide === 0 ? "bg-white" : "bg-white/40 hover:bg-white/70"
          }`}
          aria-label="Slide 1"
        ></button>
        <button
          onClick={() => setActiveSlide(1)}
          className={`h-2.5 w-2.5 rounded-full transition ${
            activeSlide === 1 ? "bg-white" : "bg-white/40 hover:bg-white/70"
          }`}
          aria-label="Slide 2"
        ></button>
        <button
          onClick={() => setActiveSlide(2)}
          className={`h-2.5 w-2.5 rounded-full transition ${
            activeSlide === 2 ? "bg-white" : "bg-white/40 hover:bg-white/70"
          }`}
          aria-label="Slide 3"
        ></button>
      </div>
    </section>
  );
}
