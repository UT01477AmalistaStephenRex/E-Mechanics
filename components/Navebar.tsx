import React from 'react'


import Link from "next/link";
import Image from "next/image";
export default function Navbar() {
    return (
      <nav className="sticky top-0 z-50 w-full border-b border-[#0b2d39] bg-[#0b2d39]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo - Left Side */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <Image
                  src="/next.svg"
                  alt="Logo"
                  width={120}
                  height={40}
                  className="invert"
                />
              </Link>
            </div>
               {/* Search Bar - Center */}
          <div className="flex flex-1 items-center justify-center px-6">
          <div className="w-full max-w-lg">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full rounded-full border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 text-gray-900 placeholder-gray-400"
              />
              <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                <svg
                  className="h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

              {/* Navigation Links & Cart - Right Side */}
          <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/shop"
              className="text-sm font-medium text-white hover:text-gray-200 transition-colors"
            >
              Shop
            </Link>
            <Link
              href="/collections"
              className="text-sm font-medium text-white hover:text-gray-200 transition-colors"
            >
              Collections
            </Link>
            <Link
              href="/myaccount"
              className="text-sm font-medium text-white hover:text-gray-200 transition-colors"
            >
              My Account
            </Link>
            <Link
              href="/help"
              className="text-sm font-medium text-white hover:text-gray-200 transition-colors"
            >
              Help & Support
            </Link>
          </div>

           {/* Shopping Cart Icon */}
            <Link
              href="/cart"  className="relative flex items-center text-white hover:text-gray-200 transition-colors"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {/* Optional: Cart badge for item count */}
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                0
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}