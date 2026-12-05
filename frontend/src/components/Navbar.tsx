"use client";

import { Bell, Search, UserRound } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-8">
      {/* Page Title */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          Dashboard
        </h2>

        <p className="text-sm text-gray-500">
          Welcome back! Here's your workspace overview.
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search anything..."
            className="w-44 text-sm outline-none placeholder:text-gray-400"
          />
        </div>

        {/* Notifications */}
        <button className="relative text-gray-500 transition hover:text-indigo-600">
          <Bell size={21} />

          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* Profile */}
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
          <UserRound size={21} />
        </button>
      </div>
    </header>
  );
}