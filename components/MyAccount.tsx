"use client";

import { useState } from "react";

const orders = [
  { id: "ORD-001234", date: "2025-11-15", total: 349.97, status: "delivered", items: 3 },
  { id: "ORD-001189", date: "2025-11-01", total: 89.99, status: "delivered", items: 1 },
  { id: "ORD-001145", date: "2025-10-20", total: 179.99, status: "shipped", items: 1 },
];

const addresses = [
  {
    id: 1,
    type: "shipping",
    name: "John Doe",
    street: "123 Main Street",
    city: "Los Angeles",
    state: "CA",
    zip: "90001",
    country: "United States",
    isDefault: true,
  },
  {
    id: 2,
    type: "billing",
    name: "John Doe",
    street: "123 Main Street",
    city: "Los Angeles",
    state: "CA",
    zip: "90001",
    country: "United States",
    isDefault: true,
  },
];

const statusClasses: Record<string, string> = {
  delivered: "text-green-600",
  processing: "text-yellow-600",
  shipped: "text-blue-600",
};

export default function MyAccount() {
  const [activeTab, setActiveTab] = useState<"profile" | "orders" | "addresses" | "settings">("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
  });

  const handleProfileChange = (field: keyof typeof profile, value: string) =>
    setProfile((prev) => ({ ...prev, [field]: value }));

  return (
    <section className="w-full bg-gray-50 py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 flex items-center gap-3">
          <span className="rounded-full bg-white p-3 shadow">👤</span>
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">My Account</h1>
            <p className="text-sm text-gray-500">Manage your profile, orders, addresses, and settings</p>
          </div>
        </header>

        <div className="mb-6 grid gap-3 rounded-2xl bg-white p-2 shadow-sm sm:grid-cols-4">
          {[
            { key: "profile", label: "Profile" },
            { key: "orders", label: "Orders" },
            { key: "addresses", label: "Addresses" },
            { key: "settings", label: "Settings" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                activeTab === tab.key ? "bg-[#0b2d39] text-white" : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "profile" && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow">
              <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              <div className="mt-4 space-y-3">
                <button className="flex w-full items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50">
                  🛒 View Shopping Cart <span className="ml-auto rounded-full bg-black px-2 text-xs text-white">2</span>
                </button>
                <button
                  className="flex w-full items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  onClick={() => setActiveTab("orders")}
                >
                  📦 View Order History
                </button>
                <button
                  className="flex w-full items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  onClick={() => setActiveTab("addresses")}
                >
                  📍 Manage Addresses
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
                <button className="text-sm font-semibold text-[#0b2d39]" onClick={() => setIsEditing((prev) => !prev)}>
                  {isEditing ? "Cancel" : "Edit"}
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-gray-600">
                  First Name
                  <input
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 text-sm focus:border-[#0b2d39] focus:outline-none focus:ring-1 focus:ring-[#0b2d39]"
                    value={profile.firstName}
                    disabled={!isEditing}
                    onChange={(e) => handleProfileChange("firstName", e.target.value)}
                  />
                </label>
                <label className="text-sm font-medium text-gray-600">
                  Last Name
                  <input
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 text-sm focus:border-[#0b2d39] focus:outline-none focus:ring-1 focus:ring-[#0b2d39]"
                    value={profile.lastName}
                    disabled={!isEditing}
                    onChange={(e) => handleProfileChange("lastName", e.target.value)}
                  />
                </label>
                <label className="text-sm font-medium text-gray-600 sm:col-span-2">
                  Email
                  <input
                    type="email"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 text-sm focus:border-[#0b2d39] focus:outline-none focus:ring-1 focus:ring-[#0b2d39]"
                    value={profile.email}
                    disabled={!isEditing}
                    onChange={(e) => handleProfileChange("email", e.target.value)}
                  />
                </label>
                <label className="text-sm font-medium text-gray-600 sm:col-span-2">
                  Phone Number
                  <input
                    type="tel"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 text-sm focus:border-[#0b2d39] focus:outline-none focus:ring-1 focus:ring-[#0b2d39]"
                    value={profile.phone}
                    disabled={!isEditing}
                    onChange={(e) => handleProfileChange("phone", e.target.value)}
                  />
                </label>
              </div>
              {isEditing && (
                <button className="mt-4 w-full rounded-full bg-[#0b2d39] px-4 py-2 text-sm font-semibold text-white">
                  Save Changes
                </button>
              )}
            </div>
          </div>
        )}

        {activeTab === "orders" && (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="rounded-2xl bg-white p-6 shadow">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{order.id}</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {new Date(order.date).toLocaleDateString(undefined, {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="text-sm">
                    <p className={`font-semibold ${statusClasses[order.status]}`}>{order.status}</p>
                    <p className="text-gray-500">
                      {order.items} {order.items === 1 ? "item" : "items"}
                    </p>
                    <p className="text-lg font-semibold text-gray-900">${order.total.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "addresses" && (
          <div className="space-y-4">
            {addresses.map((address) => (
              <div key={address.id} className="rounded-2xl bg-white p-6 shadow">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">{address.type}</p>
                  {address.isDefault && (
                    <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">Default</span>
                  )}
                </div>
                <div className="mt-3 text-sm text-gray-600">
                  <p>{address.name}</p>
                  <p>{address.street}</p>
                  <p>
                    {address.city}, {address.state} {address.zip}
                  </p>
                  <p>{address.country}</p>
                </div>
              </div>
            ))}
            <button className="w-full rounded-2xl border border-dashed border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50">
              Add New Address
            </button>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow">
              <h3 className="text-lg font-semibold text-gray-900">Security</h3>
              <div className="mt-4 grid gap-4">
                <label className="text-sm text-gray-500">
                  Current Password
                  <input
                    type="password"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 text-sm focus:border-[#0b2d39] focus:outline-none focus:ring-1 focus:ring-[#0b2d39]"
                    placeholder="••••••••"
                  />
                </label>
                <label className="text-sm text-gray-500">
                  New Password
                  <input
                    type="password"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 text-sm focus:border-[#0b2d39] focus:outline-none focus:ring-[#0b2d39]"
                  />
                </label>
                <label className="text-sm text-gray-500">
                  Confirm New Password
                  <input
                    type="password"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 text-sm focus:border-[#0b2d39] focus:outline-none focus:ring-[#0b2d39]"
                  />
                </label>
                <button className="rounded-full bg-[#0b2d39] px-4 py-2 text-sm font-semibold text-white">Update Password</button>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow">
              <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
              {[
                { label: "Order Updates", helper: "Receive updates about your orders", checked: true },
                { label: "Promotional Emails", helper: "Receive special offers and promotions", checked: true },
                { label: "Newsletter", helper: "Stay updated with new arrivals", checked: false },
              ].map((item) => (
                <label
                  key={item.label}
                  className="mt-4 flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3"
                >
                  <span>
                    <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                    <p className="text-xs text-gray-500">{item.helper}</p>
                  </span>
                  <input
                    type="checkbox"
                    defaultChecked={item.checked}
                    className="h-5 w-5 rounded border-gray-300 text-[#0b2d39] focus:ring-[#0b2d39]"
                  />
                </label>
              ))}
            </div>

            <button className="w-full rounded-full border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50">
              Sign Out
            </button>
          </div>
        )}
      </div>
    </section>
  );
}