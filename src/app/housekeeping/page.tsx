"use client";

import { useState } from "react";

type Task = {
  id: number;
  room: string;
  employee: string;
  status: "Na čekanju" | "U toku" | "Završeno";
  priority: "Normalan" | "Visok" | "Hitan";
  date: string;
};

export default function HousekeepingPage() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      room: "101",
      employee: "Ana Petrović",
      status: "Na čekanju",
      priority: "Visok",
      date: "2026-12-22",
    },
    {
      id: 2,
      room: "102",
      employee: "Milica Jovanović",
      status: "U toku",
      priority: "Normalan",
      date: "2026-12-22",
    },
    {
      id: 3,
      room: "205",
      employee: "Jelena Marković",
      status: "Završeno",
      priority: "Normalan",
      date: "2026-12-22",
    },
    {
      id: 4,
      room: "301",
      employee: "Ana Petrović",
      status: "Na čekanju",
      priority: "Hitan",
      date: "2026-12-22",
    },
    {
      id: 5,
      room: "210",
      employee: "Milica Jovanović",
      status: "U toku",
      priority: "Visok",
      date: "2026-12-22",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Sve");

  const [form, setForm] = useState({
    room: "",
    employee: "",
    priority: "Normalan" as Task["priority"],
  });

  const waiting = tasks.filter(
    (task) => task.status === "Na čekanju"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "U toku"
  ).length;

  const completed = tasks.filter(
    (task) => task.status === "Završeno"
  ).length;

  function changeStatus(id: number, status: Task["status"]) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  }

  function addTask(e: React.FormEvent) {
    e.preventDefault();

    if (!form.room.trim() || !form.employee.trim()) {
      alert("Popunite sva obavezna polja.");
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      room: form.room,
      employee: form.employee,
      status: "Na čekanju",
      priority: form.priority,
      date: new Date().toISOString().split("T")[0],
    };

    setTasks((previous) => [newTask, ...previous]);

    setForm({
      room: "",
      employee: "",
      priority: "Normalan",
    });

    setShowForm(false);
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.room.toLowerCase().includes(search.toLowerCase()) ||
      task.employee.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "Sve" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  function statusStyle(status: Task["status"]) {
    if (status === "Završeno") {
      return "bg-emerald-50 text-emerald-600";
    }

    if (status === "U toku") {
      return "bg-blue-50 text-blue-600";
    }

    return "bg-amber-50 text-amber-600";
  }

  function priorityStyle(priority: Task["priority"]) {
    if (priority === "Hitan") {
      return "bg-red-50 text-red-600";
    }

    if (priority === "Visok") {
      return "bg-orange-50 text-orange-600";
    }

    return "bg-slate-100 text-slate-600";
  }

  return (
    <main className="min-h-screen bg-[#f5f7fb] p-6 md:p-10">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-blue-600">
              NUR MANAGEMENT
            </p>

            <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Housekeeping
            </h1>

            <p className="mt-2 text-slate-500">
              Upravljanje čišćenjem i održavanjem hotelskih soba.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
          >
            + Novi zadatak
          </button>
        </div>

        {/* STATISTIKA */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Ukupno zadataka</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {tasks.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Na čekanju</p>
            <h2 className="mt-3 text-3xl font-bold text-amber-500">
              {waiting}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">U toku</p>
            <h2 className="mt-3 text-3xl font-bold text-blue-600">
              {inProgress}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Završeno</p>
            <h2 className="mt-3 text-3xl font-bold text-emerald-600">
              {completed}
            </h2>
          </div>

        </div>

        {/* NOVI ZADATAK */}
        {showForm && (
          <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              Kreiranje zadatka
            </h2>

            <form onSubmit={addTask}>
              <div className="grid gap-5 md:grid-cols-3">

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Broj sobe
                  </label>

                  <input
                    type="text"
                    placeholder="Npr. 105"
                    value={form.room}
                    onChange={(e) =>
                      setForm({ ...form, room: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Zaduženi zaposleni
                  </label>

                  <input
                    type="text"
                    placeholder="Ime zaposlenog"
                    value={form.employee}
                    onChange={(e) =>
                      setForm({ ...form, employee: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Prioritet
                  </label>

                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        priority: e.target.value as Task["priority"],
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none"
                  >
                    <option value="Normalan">Normalan</option>
                    <option value="Visok">Visok</option>
                    <option value="Hitan">Hitan</option>
                  </select>
                </div>

              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Sačuvaj zadatak
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl bg-slate-100 px-6 py-3 font-semibold text-slate-600"
                >
                  Otkaži
                </button>
              </div>
            </form>
          </div>
        )}

        {/* LISTA ZADATAKA */}
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Zadaci čišćenja
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Pregled svih aktivnosti housekeeping osoblja.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                placeholder="Pretraži sobu ili zaposlenog..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="rounded-xl border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-xl border border-slate-200 px-4 py-2 outline-none"
              >
                <option value="Sve">Svi zadaci</option>
                <option value="Na čekanju">Na čekanju</option>
                <option value="U toku">U toku</option>
                <option value="Završeno">Završeno</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-sm text-slate-500">
                <tr>
                  <th className="px-6 py-4">Soba</th>
                  <th className="px-6 py-4">Zaposleni</th>
                  <th className="px-6 py-4">Prioritet</th>
                  <th className="px-6 py-4">Datum</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Promeni status</th>
                </tr>
              </thead>

              <tbody>
                {filteredTasks.map((task) => (
                  <tr
                    key={task.id}
                    className="border-t border-slate-100 hover:bg-slate-50"
                  >
                    <td className="px-6 py-5 font-bold text-slate-800">
                      Soba {task.room}
                    </td>

                    <td className="px-6 py-5 text-slate-600">
                      {task.employee}
                    </td>

                    <td className="px-6 py-5">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyle(task.priority)}`}>
                        {task.priority}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-slate-500">
                      {task.date}
                    </td>

                    <td className="px-6 py-5">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(task.status)}`}>
                        {task.status}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <select
                        value={task.status}
                        onChange={(e) =>
                          changeStatus(
                            task.id,
                            e.target.value as Task["status"]
                          )
                        }
                        className="rounded-lg border border-slate-200 p-2 text-sm outline-none"
                      >
                        <option value="Na čekanju">Na čekanju</option>
                        <option value="U toku">U toku</option>
                        <option value="Završeno">Završeno</option>
                      </select>
                    </td>
                  </tr>
                ))}

                {filteredTasks.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                      Nema pronađenih zadataka.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 p-5 text-sm text-slate-400">
            Ukupno prikazanih zadataka: {filteredTasks.length}
          </div>

        </div>

        <div className="mt-8 text-center text-sm text-slate-400">
          NUR Management System © 2026
        </div>

      </div>
    </main>
  );
}