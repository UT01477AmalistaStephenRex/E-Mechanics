import React from "react";
import Link from "next/link";

export default function MyAccount() {
  return (
    <section className="w-full bg-gray-50 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">My Account</h1>
          <p className="mt-2 text-gray-600">
            Manage your account settings, orders, and preferences
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Account Overview Card */}
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0b2d39] text-2xl font-bold text-white">
                JD
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  John Doe
                </h2>
                <p className="text-sm text-gray-600">john.doe@example.com</p>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <button className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50">
                Edit Profile
              </button>
              <button className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50">
                Change Password
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Account Overview
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Total Orders</span>
                <span className="text-lg font-semibold text-gray-900">12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Pending Orders</span>
                <span className="text-lg font-semibold text-orange-600">2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Completed Orders</span>
                <span className="text-lg font-semibold text-green-600">10</span>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="rounded-2xl bg-white p-6 shadow-md md:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                Recent Orders
              </h3>
              <Link
                href="/orders"
                className="text-sm font-medium text-[#0b2d39] hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                <div>
                  <p className="font-medium text-gray-900">Order #12345</p>
                  <p className="text-sm text-gray-600">Placed on Jan 15, 2024</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">$1,245.00</p>
                  <span className="text-xs text-green-600">Delivered</span>
                </div>
              </div>
              <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                <div>
                  <p className="font-medium text-gray-900">Order #12344</p>
                  <p className="text-sm text-gray-600">Placed on Jan 10, 2024</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">$890.50</p>
                  <span className="text-xs text-orange-600">Processing</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Order #12343</p>
                  <p className="text-sm text-gray-600">Placed on Jan 5, 2024</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">$2,150.00</p>
                  <span className="text-xs text-blue-600">Shipped</span>
                </div>
              </div>
            </div>
          </div>

          {/* Saved Addresses */}
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                Saved Addresses
              </h3>
              <button className="text-sm font-medium text-[#0b2d39] hover:underline">
                Add New
              </button>
            </div>
            <div className="space-y-3">
              <div className="rounded-lg border border-gray-200 p-4">
                <p className="font-medium text-gray-900">Default Address</p>
                <p className="mt-1 text-sm text-gray-600">
                  123 Industrial Way
                  <br />
                  Manufacturing District, City 12345
                  <br />
                  United States
                </p>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                Payment Methods
              </h3>
              <button className="text-sm font-medium text-[#0b2d39] hover:underline">
                Add Card
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded bg-gray-200"></div>
                  <div>
                    <p className="font-medium text-gray-900">**** **** **** 4242</p>
                    <p className="text-xs text-gray-600">Expires 12/25</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">Default</span>
              </div>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <div className="mt-8">
          <button className="w-full rounded-lg border border-red-300 bg-white px-6 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50">
            Log Out
          </button>
        </div>
      </div>
    </section>
  );
}

