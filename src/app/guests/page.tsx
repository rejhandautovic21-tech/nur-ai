"use client";

import { useState } from "react";

type Guest = {
  id: number;
  name: string;
  email: string;
  phone: string;
  country: string;
  visits: number;
  spent: number;
  status: "VIP" | "Regular" | "New";
};

const initialGuests: Guest[] = [
  {
    id: 1,
    name: "Alexander Smith",
    email: "alex@example.com",
    phone: "+44 7700 900123",
    country: "United Kingdom",
    visits: 5,
    spent: 1250,
    status: "VIP",
  },
  {
    id: 2,
    name: "Sophia Williams",
    email: "sophia@example.com",
    phone: "+49 170 1234567",
    country: "Germany",
    visits: 3,
    spent: 780,
    status: "Regular",
  },
  {
    id: 3,
    name: "James Brown",
    email: "james@example.com",
    phone: "+1 202 555 0147",
    country: "United States",
    visits: 1,
    spent: 250,
    status: "New",
  },
  {
    id: 4,
    name: "Isabella Rossi",
    email: "isabella@example.com",
    phone: "+39 333 1234567",
    country: "Italy",
    visits: 7,
    spent: 2100,
    status: "VIP",
  },
];

export default function GuestsPage() {
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
  });

  const vip = guests.filter(g => g.status === "VIP").length;

  const totalSpent = guests.reduce(
    (sum, guest) => sum + guest.spent,
    0
  );

  const filteredGuests = guests.filter(g =>
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.email.toLowerCase().includes(search.toLowerCase()) ||
    g.country.toLowerCase().includes(search.toLowerCase())
  );

  function addGuest() {
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.country.trim()
    ) {
      alert("Please complete all fields.");
      return;
    }

    const emailExists = guests.some(
      g => g.email.toLowerCase() === form.email.trim().toLowerCase()
    );

    if (emailExists) {
      alert("This guest already exists.");
      return;
    }

    const newGuest: Guest = {
      id: Date.now(),
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      country: form.country.trim(),
      visits: 0,
      spent: 0,
      status: "New",
    };

    setGuests([...guests, newGuest]);

    setForm({
      name: "",
      email: "",
      phone: "",
      country: "",
    });

    setShowForm(false);
  }

  const statusColors = {
    VIP: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    Regular: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    New: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  };

  return (
    <main className="min-h-screen bg-[#080d18] text-white p-6 md:p-10">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="flex flex-col md:flex-row justify-between gap-5 mb-10">

          <div>
            <p className="text-emerald-400 text-sm tracking-widest mb-2">
              NUR HOTEL MANAGEMENT
            </p>

            <h1 className="text-4xl font-bold">
              Guests <span className="text-emerald-400">.</span>
            </h1>

            <p className="text-gray-400 mt-2">
              Manage guest profiles and relationships.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-6 py-3 rounded-xl"
          >
            + Add New Guest
          </button>

        </div>

        {/* STATISTICS */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

          {[
            { title: "Total Guests", value: guests.length },
            { title: "VIP Guests", value: vip },
            {
              title: "Regular Guests",
              value: guests.filter(g => g.status === "Regular").length,
            },
            {
              title: "New Guests",
              value: guests.filter(g => g.status === "New").length,
            },
          ].map(stat => (
            <div
              key={stat.title}
              className="bg-[#111a2b] border border-white/5 rounded-2xl p-5"
            >
              <p className="text-gray-400 text-sm">{stat.title}</p>

              <h2 className="text-3xl font-bold mt-3">
                {stat.value}
              </h2>
            </div>
          ))}

        </div>

        {/* TOTAL SPENT */}

        <div className="bg-[#111a2b] border border-white/5 rounded-2xl p-6 mb-8">

          <p className="text-gray-400 text-sm">
            Total Guest Spending
          </p>

          <h2 className="text-3xl font-bold text-emerald-400 mt-2">
            €{totalSpent.toLocaleString()}
          </h2>

        </div>

        {/* ADD GUEST FORM */}

        {showForm && (
          <div className="bg-[#111a2b] border border-white/10 rounded-2xl p-6 mb-8">

            <h2 className="text-xl font-bold mb-6">
              Create Guest Profile
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <input
                placeholder="Full name"
                value={form.name}
                onChange={e => setForm({
                  ...form,
                  name: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

              <input
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={e => setForm({
                  ...form,
                  email: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

              <input
                placeholder="Phone number"
                value={form.phone}
                onChange={e => setForm({
                  ...form,
                  phone: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

              <input
                placeholder="Country"
                value={form.country}
                onChange={e => setForm({
                  ...form,
                  country: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

            </div>

            <button
              onClick={addGuest}
              className="mt-6 bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-6 py-3 rounded-xl"
            >
              Save Guest
            </button>

          </div>
        )}

        {/* SEARCH */}

        <div className="mb-6">

          <input
            placeholder="Search by name, email or country..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full md:w-96 bg-[#111a2b] border border-white/10 rounded-xl px-5 py-3 outline-none"
          />

        </div>

        {/* GUEST TABLE */}

        <div className="bg-[#111a2b] border border-white/5 rounded-2xl overflow-hidden">

          <div className="p-6 border-b border-white/5">
            <h2 className="text-xl font-bold">
              Guest Directory
            </h2>

            <p className="text-gray-400 text-sm mt-1">
              All registered hotel guests.
            </p>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="text-gray-400 text-sm bg-white/[0.02]">

                <tr>
                  <th className="p-5">Guest</th>
                  <th className="p-5">Contact</th>
                  <th className="p-5">Country</th>
                  <th className="p-5">Visits</th>
                  <th className="p-5">Total Spent</th>
                  <th className="p-5">Category</th>
                </tr>

              </thead>

              <tbody>

                {filteredGuests.map(guest => (

                  <tr
                    key={guest.id}
                    className="border-t border-white/5 hover:bg-white/[0.02]"
                  >

                    <td className="p-5 font-semibold">
                      {guest.name}
                    </td>

                    <td className="p-5">
                      <p className="text-gray-300 text-sm">
                        {guest.email}
                      </p>

                      <p className="text-gray-500 text-xs">
                        {guest.phone}
                      </p>
                    </td>

                    <td className="p-5 text-gray-300">
                      {guest.country}
                    </td>

                    <td className="p-5">
                      {guest.visits}
                    </td>

                    <td className="p-5 font-semibold">
                      €{guest.spent.toLocaleString()}
                    </td>

                    <td className="p-5">

                      <span className={`px-3 py-1 rounded-full text-xs border ${statusColors[guest.status]}`}>
                        {guest.status}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

            {filteredGuests.length === 0 && (
              <p className="text-center text-gray-400 py-10">
                No guests found.
              </p>
            )}

          </div>

        </div>

        <div className="text-center text-gray-500 text-sm mt-10">
          NUR AI © 2026 — Intelligent Hotel Management System
        </div>

      </div>

    </main>
  );
}