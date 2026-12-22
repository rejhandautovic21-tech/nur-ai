
"use client";

import { useState } from "react";

export default function Home() {
  const [active, setActive] = useState("Dashboard");

  const menu = [
    "Dashboard",
    "Reservations",
    "Rooms",
    "Guests",
    "Housekeeping",
    "Employees",
    "Finance",
    "Analytics",
    "NUR AI Assistant",
    "Settings",
  ];

  return (
    <main className="min-h-screen bg-[#0b1018] text-white flex">
      <aside className="w-64 min-h-screen bg-[#111a27] border-r border-white/10 p-6">
        <h1 className="text-3xl font-bold tracking-widest text-amber-400">
          NUR
        </h1>

        <p className="text-gray-400 text-xs mt-2 mb-10">
          INTELLIGENT HOTEL MANAGEMENT
        </p>

        <p className="text-gray-500 text-xs mb-4">MAIN MENU</p>

        <nav className="space-y-2">
          {menu.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={
                active === item
                  ? "w-full text-left px-4 py-3 rounded-xl bg-amber-500 text-black font-semibold"
                  : "w-full text-left px-4 py-3 rounded-xl text-gray-300 hover:bg-white/10"
              }
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="mt-16 p-4 rounded-xl bg-white/5">
          <p className="text-amber-400 font-semibold">NUR AI</p>
          <p className="text-gray-400 text-xs mt-2">
            Your intelligent hotel partner.
          </p>
        </div>
      </aside>

      <section className="flex-1 p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <p className="text-gray-400 text-sm">WELCOME TO NUR</p>
            <h2 className="text-3xl font-bold mt-2">{active}</h2>
          </div>

          <div className="bg-[#172231] px-5 py-3 rounded-xl border border-white/10">
            <span className="text-green-400">●</span> System Online
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {[
            ["Total Rooms", "120", "+8%"],
            ["Occupied Rooms", "86", "71.6%"],
            ["Today's Reservations", "24", "+12%"],
            ["Today's Revenue", "€4,850", "+15%"],
          ].map(([title, value, change]) => (
            <div
              key={title}
              className="bg-[#141f2e] border border-white/10 rounded-2xl p-6"
            >
              <p className="text-gray-400 text-sm">{title}</p>
              <h3 className="text-3xl font-bold mt-4">{value}</h3>
              <p className="text-green-400 text-sm mt-3">{change}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
          <div className="bg-[#141f2e] border border-white/10 rounded-2xl p-7">
            <h3 className="text-xl font-semibold mb-5">Hotel Overview</h3>
            <p className="text-gray-400">
              Welcome to your hotel management workspace.
            </p>

            <div className="mt-8">
              <div className="flex justify-between mb-3">
                <span className="text-gray-400">Room Occupancy</span>
                <span className="text-amber-400">71.6%</span>
              </div>

              <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full w-[71.6%] bg-amber-400 rounded-full" />
              </div>
            </div>
          </div>

          <div className="bg-[#141f2e] border border-white/10 rounded-2xl p-7">
            <h3 className="text-xl font-semibold mb-5">
              NUR AI Assistant
            </h3>

            <p className="text-gray-400 mb-6">
              Your hotel intelligence starts here.
            </p>

            <div className="bg-[#0b1018] rounded-xl p-5 border border-white/10">
              <p className="text-amber-400 font-semibold">
                NUR Intelligence
              </p>

              <p className="text-gray-400 text-sm mt-2">
                Welcome! I am ready to help you manage your hotel.
              </p>
            </div>
          </div>
        </div>

        <footer className="text-gray-600 text-xs mt-12">
          NUR AI HOTEL MANAGEMENT SYSTEM © 2026
        </footer>
      </section>
    </main>
  );
}
