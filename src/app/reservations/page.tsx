"use client";

import { useState } from "react";

type Reservation = {
  id: number;
  guest: string;
  email: string;
  room: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  price: number;
  status: "Confirmed" | "Pending" | "Cancelled";
};

const initialReservations: Reservation[] = [
  {
    id: 1,
    guest: "Alexander Smith",
    email: "alex@example.com",
    room: "101",
    checkIn: "2026-12-23",
    checkOut: "2026-12-26",
    guests: 2,
    price: 150,
    status: "Confirmed",
  },
  {
    id: 2,
    guest: "Sophia Williams",
    email: "sophia@example.com",
    room: "102",
    checkIn: "2026-12-24",
    checkOut: "2026-12-28",
    guests: 2,
    price: 340,
    status: "Pending",
  },
  {
    id: 3,
    guest: "James Brown",
    email: "james@example.com",
    room: "201",
    checkIn: "2026-12-25",
    checkOut: "2026-12-27",
    guests: 1,
    price: 100,
    status: "Confirmed",
  },
];

export default function ReservationsPage() {
  const [reservations, setReservations] =
    useState<Reservation[]>(initialReservations);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    guest: "",
    email: "",
    room: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    price: 0,
  });

  const confirmed = reservations.filter(
    r => r.status === "Confirmed"
  ).length;

  const pending = reservations.filter(
    r => r.status === "Pending"
  ).length;

  const cancelled = reservations.filter(
    r => r.status === "Cancelled"
  ).length;

  const totalRevenue = reservations
    .filter(r => r.status === "Confirmed")
    .reduce((sum, r) => sum + r.price, 0);

  const filteredReservations = reservations.filter(r => {
    const matchesSearch =
      r.guest.toLowerCase().includes(search.toLowerCase()) ||
      r.room.includes(search);

    const matchesFilter =
      filter === "All" || r.status === filter;

    return matchesSearch && matchesFilter;
  });

  function addReservation() {
    if (
      !form.guest.trim() ||
      !form.email.trim() ||
      !form.room.trim() ||
      !form.checkIn ||
      !form.checkOut ||
      form.price <= 0
    ) {
      alert("Please complete all required fields.");
      return;
    }

    if (form.checkOut <= form.checkIn) {
      alert("Check-out must be after check-in.");
      return;
    }

    const roomTaken = reservations.some(r =>
      r.room === form.room &&
      r.status !== "Cancelled" &&
      form.checkIn < r.checkOut &&
      form.checkOut > r.checkIn
    );

    if (roomTaken) {
      alert("This room is already reserved for these dates.");
      return;
    }

    const newReservation: Reservation = {
      id: Date.now(),
      ...form,
      guest: form.guest.trim(),
      email: form.email.trim(),
      status: "Confirmed",
    };

    setReservations([...reservations, newReservation]);

    setForm({
      guest: "",
      email: "",
      room: "",
      checkIn: "",
      checkOut: "",
      guests: 1,
      price: 0,
    });

    setShowForm(false);
  }

  function changeStatus(
    id: number,
    status: Reservation["status"]
  ) {
    setReservations(reservations.map(r =>
      r.id === id ? { ...r, status } : r
    ));
  }

  const statusColors = {
    Confirmed:
      "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Pending:
      "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    Cancelled:
      "bg-red-500/10 text-red-400 border-red-500/20",
  };

  const stats = [
    { title: "Total Reservations", value: reservations.length },
    { title: "Confirmed", value: confirmed },
    { title: "Pending", value: pending },
    { title: "Cancelled", value: cancelled },
  ];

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
              Reservations <span className="text-emerald-400">.</span>
            </h1>

            <p className="text-gray-400 mt-2">
              Manage bookings, guests and hotel reservations.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-6 py-3 rounded-xl"
          >
            + New Reservation
          </button>

        </div>

        {/* STATISTICS */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

          {stats.map(stat => (
            <div
              key={stat.title}
              className="bg-[#111a2b] border border-white/5 rounded-2xl p-5"
            >
              <p className="text-gray-400 text-sm">
                {stat.title}
              </p>

              <h2 className="text-3xl font-bold mt-3">
                {stat.value}
              </h2>
            </div>
          ))}

        </div>

        {/* REVENUE */}

        <div className="bg-[#111a2b] border border-white/5 rounded-2xl p-6 mb-8">

          <p className="text-gray-400 text-sm">
            Confirmed Booking Revenue
          </p>

          <h2 className="text-3xl font-bold text-emerald-400 mt-2">
            €{totalRevenue.toLocaleString()}
          </h2>

        </div>

        {/* NEW RESERVATION FORM */}

        {showForm && (
          <div className="bg-[#111a2b] border border-white/10 rounded-2xl p-6 mb-8">

            <h2 className="text-xl font-bold mb-6">
              Create New Reservation
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

              <input
                placeholder="Guest full name"
                value={form.guest}
                onChange={e => setForm({
                  ...form,
                  guest: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

              <input
                type="email"
                placeholder="Guest email"
                value={form.email}
                onChange={e => setForm({
                  ...form,
                  email: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

              <input
                placeholder="Room number"
                value={form.room}
                onChange={e => setForm({
                  ...form,
                  room: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

              <div>
                <label className="text-gray-400 text-sm">
                  Check-in
                </label>

                <input
                  type="date"
                  value={form.checkIn}
                  onChange={e => setForm({
                    ...form,
                    checkIn: e.target.value,
                  })}
                  className="bg-[#080d18] border border-white/10 rounded-xl p-3 w-full mt-1"
                />
              </div>

              <div>
                <label className="text-gray-400 text-sm">
                  Check-out
                </label>

                <input
                  type="date"
                  value={form.checkOut}
                  onChange={e => setForm({
                    ...form,
                    checkOut: e.target.value,
                  })}
                  className="bg-[#080d18] border border-white/10 rounded-xl p-3 w-full mt-1"
                />
              </div>

              <input
                type="number"
                min="1"
                placeholder="Number of guests"
                value={form.guests}
                onChange={e => setForm({
                  ...form,
                  guests: Number(e.target.value),
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

              <input
                type="number"
                min="1"
                placeholder="Total price (€)"
                value={form.price || ""}
                onChange={e => setForm({
                  ...form,
                  price: Number(e.target.value),
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

            </div>

            <button
              onClick={addReservation}
              className="mt-6 bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-6 py-3 rounded-xl"
            >
              Save Reservation
            </button>

          </div>
        )}

        {/* SEARCH AND FILTER */}

        <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">

          <input
            placeholder="Search guest or room..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-[#111a2b] border border-white/10 rounded-xl px-5 py-3"
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="bg-[#111a2b] border border-white/10 rounded-xl px-5 py-3"
          >
            <option value="All">All Reservations</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Pending">Pending</option>
            <option value="Cancelled">Cancelled</option>
          </select>

        </div>

        {/* RESERVATIONS TABLE */}

        <div className="bg-[#111a2b] border border-white/5 rounded-2xl overflow-hidden">

          <div className="p-6 border-b border-white/5">
            <h2 className="text-xl font-bold">
              All Reservations
            </h2>

            <p className="text-gray-400 text-sm mt-1">
              Monitor and manage hotel bookings.
            </p>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="text-gray-400 text-sm bg-white/[0.02]">

                <tr>
                  <th className="p-5">Guest</th>
                  <th className="p-5">Room</th>
                  <th className="p-5">Check-in</th>
                  <th className="p-5">Check-out</th>
                  <th className="p-5">Guests</th>
                  <th className="p-5">Price</th>
                  <th className="p-5">Status</th>
                  <th className="p-5">Manage</th>
                </tr>

              </thead>

              <tbody>

                {filteredReservations.map(r => (

                  <tr
                    key={r.id}
                    className="border-t border-white/5 hover:bg-white/[0.02]"
                  >

                    <td className="p-5">
                      <p className="font-semibold">{r.guest}</p>
                      <p className="text-gray-500 text-xs">{r.email}</p>
                    </td>

                    <td className="p-5">#{r.room}</td>

                    <td className="p-5 text-gray-300">
                      {r.checkIn}
                    </td>

                    <td className="p-5 text-gray-300">
                      {r.checkOut}
                    </td>

                    <td className="p-5">{r.guests}</td>

                    <td className="p-5 font-semibold">
                      €{r.price}
                    </td>

                    <td className="p-5">

                      <span className={`px-3 py-1 rounded-full text-xs border ${statusColors[r.status]}`}>
                        {r.status}
                      </span>

                    </td>

                    <td className="p-5">

                      <select
                        value={r.status}
                        onChange={e => changeStatus(
                          r.id,
                          e.target.value as Reservation["status"]
                        )}
                        className="bg-[#080d18] border border-white/10 rounded-lg p-2 text-sm"
                      >
                        <option value="Confirmed">Confirmed</option>
                        <option value="Pending">Pending</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

            {filteredReservations.length === 0 && (
              <p className="text-center text-gray-400 py-10">
                No reservations found.
              </p>
            )}

          </div>

        </div>

        {/* FOOTER */}

        <div className="text-center text-gray-500 text-sm mt-10">
          NUR AI © 2026 — Intelligent Hotel Management System
        </div>

      </div>

    </main>
  );
}