"use client";

import { useState } from "react";

type Room = {
  id: number;
  number: string;
  type: string;
  floor: number;
  price: number;
  status: "Available" | "Occupied" | "Cleaning" | "Maintenance";
};

const initialRooms: Room[] = [
  { id: 1, number: "101", type: "Standard", floor: 1, price: 50, status: "Available" },
  { id: 2, number: "102", type: "Deluxe", floor: 1, price: 85, status: "Occupied" },
  { id: 3, number: "103", type: "Suite", floor: 1, price: 150, status: "Cleaning" },
  { id: 4, number: "201", type: "Standard", floor: 2, price: 50, status: "Available" },
  { id: 5, number: "202", type: "Deluxe", floor: 2, price: 85, status: "Occupied" },
  { id: 6, number: "203", type: "Suite", floor: 2, price: 150, status: "Maintenance" },
];

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [newRoom, setNewRoom] = useState({
    number: "",
    type: "Standard",
    floor: 1,
    price: 50,
  });

  const available = rooms.filter(r => r.status === "Available").length;
  const occupied = rooms.filter(r => r.status === "Occupied").length;
  const cleaning = rooms.filter(r => r.status === "Cleaning").length;
  const maintenance = rooms.filter(r => r.status === "Maintenance").length;

  const filteredRooms = rooms.filter(room => {
    const matchesFilter = filter === "All" || room.status === filter;
    const matchesSearch = room.number.includes(search);
    return matchesFilter && matchesSearch;
  });

  function changeStatus(id: number, status: Room["status"]) {
    setRooms(rooms.map(room =>
      room.id === id ? { ...room, status } : room
    ));
  }

  function addRoom() {
    if (!newRoom.number.trim()) return;

    if (rooms.some(room => room.number === newRoom.number.trim())) {
      alert("Room number already exists!");
      return;
    }

    setRooms([
      ...rooms,
      {
        id: Date.now(),
        ...newRoom,
        number: newRoom.number.trim(),
        status: "Available",
      },
    ]);

    setNewRoom({
      number: "",
      type: "Standard",
      floor: 1,
      price: 50,
    });

    setShowForm(false);
  }

  const stats = [
    { title: "Total Rooms", value: rooms.length, color: "text-white" },
    { title: "Available", value: available, color: "text-emerald-400" },
    { title: "Occupied", value: occupied, color: "text-blue-400" },
    { title: "Cleaning", value: cleaning, color: "text-yellow-400" },
    { title: "Maintenance", value: maintenance, color: "text-red-400" },
  ];

  const statusColors = {
    Available: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Occupied: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Cleaning: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    Maintenance: "bg-red-500/10 text-red-400 border-red-500/20",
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
              Rooms <span className="text-emerald-400">.</span>
            </h1>

            <p className="text-gray-400 mt-2">
              Manage your hotel rooms and availability.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-6 py-3 rounded-xl transition"
          >
            + Add New Room
          </button>

        </div>

        {/* STATISTICS */}

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">

          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-[#111a2b] border border-white/5 rounded-2xl p-5"
            >
              <p className="text-gray-400 text-sm">{stat.title}</p>

              <h2 className={`text-3xl font-bold mt-3 ${stat.color}`}>
                {stat.value}
              </h2>
            </div>
          ))}

        </div>

        {/* ADD ROOM FORM */}

        {showForm && (
          <div className="bg-[#111a2b] border border-white/10 rounded-2xl p-6 mb-8">

            <h2 className="text-xl font-bold mb-5">
              Add New Room
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

              <input
                placeholder="Room number"
                value={newRoom.number}
                onChange={e => setNewRoom({
                  ...newRoom,
                  number: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3 outline-none"
              />

              <select
                value={newRoom.type}
                onChange={e => setNewRoom({
                  ...newRoom,
                  type: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              >
                <option>Standard</option>
                <option>Deluxe</option>
                <option>Suite</option>
              </select>

              <input
                type="number"
                placeholder="Floor"
                value={newRoom.floor}
                onChange={e => setNewRoom({
                  ...newRoom,
                  floor: Number(e.target.value),
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

              <input
                type="number"
                placeholder="Price"
                value={newRoom.price}
                onChange={e => setNewRoom({
                  ...newRoom,
                  price: Number(e.target.value),
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

            </div>

            <button
              onClick={addRoom}
              className="mt-5 bg-emerald-500 text-black font-semibold px-6 py-3 rounded-xl"
            >
              Save Room
            </button>

          </div>
        )}

        {/* FILTERS */}

        <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">

          <input
            placeholder="Search room number..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-[#111a2b] border border-white/10 rounded-xl px-5 py-3 outline-none"
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="bg-[#111a2b] border border-white/10 rounded-xl px-5 py-3"
          >
            <option value="All">All Rooms</option>
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
            <option value="Cleaning">Cleaning</option>
            <option value="Maintenance">Maintenance</option>
          </select>

        </div>

        {/* ROOMS TABLE */}

        <div className="bg-[#111a2b] border border-white/5 rounded-2xl overflow-hidden">

          <div className="p-6 border-b border-white/5">
            <h2 className="text-xl font-bold">Room Overview</h2>
            <p className="text-gray-400 text-sm mt-1">
              Manage and monitor all hotel rooms.
            </p>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="text-gray-400 text-sm bg-white/[0.02]">

                <tr>
                  <th className="p-5">Room</th>
                  <th className="p-5">Type</th>
                  <th className="p-5">Floor</th>
                  <th className="p-5">Price / Night</th>
                  <th className="p-5">Status</th>
                  <th className="p-5">Change Status</th>
                </tr>

              </thead>

              <tbody>

                {filteredRooms.map(room => (

                  <tr
                    key={room.id}
                    className="border-t border-white/5 hover:bg-white/[0.02]"
                  >

                    <td className="p-5 font-bold">
                      #{room.number}
                    </td>

                    <td className="p-5 text-gray-300">
                      {room.type}
                    </td>

                    <td className="p-5 text-gray-300">
                      {room.floor}
                    </td>

                    <td className="p-5 text-gray-300">
                      €{room.price}
                    </td>

                    <td className="p-5">

                      <span className={`px-3 py-1 rounded-full text-xs border ${statusColors[room.status]}`}>
                        {room.status}
                      </span>

                    </td>

                    <td className="p-5">

                      <select
                        value={room.status}
                        onChange={e => changeStatus(
                          room.id,
                          e.target.value as Room["status"]
                        )}
                        className="bg-[#080d18] border border-white/10 rounded-lg p-2 text-sm"
                      >
                        <option value="Available">Available</option>
                        <option value="Occupied">Occupied</option>
                        <option value="Cleaning">Cleaning</option>
                        <option value="Maintenance">Maintenance</option>
                      </select>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

            {filteredRooms.length === 0 && (
              <p className="text-center text-gray-400 py-10">
                No rooms found.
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