"use client";

import { useState } from "react";

type Transaction = {
  id: number;
  title: string;
  category: string;
  amount: number;
  type: "Prihod" | "Rashod";
  date: string;
};

export default function FinancePage() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 1,
      title: "Rezervacija sobe 101",
      category: "Smeštaj",
      amount: 250,
      type: "Prihod",
      date: "2026-12-20",
    },
    {
      id: 2,
      title: "Nabavka hrane",
      category: "Restoran",
      amount: 85,
      type: "Rashod",
      date: "2026-12-20",
    },
    {
      id: 3,
      title: "Rezervacija sobe 205",
      category: "Smeštaj",
      amount: 320,
      type: "Prihod",
      date: "2026-12-19",
    },
    {
      id: 4,
      title: "Račun za električnu energiju",
      category: "Režije",
      amount: 120,
      type: "Rashod",
      date: "2026-12-18",
    },
    {
      id: 5,
      title: "Hotelski restoran",
      category: "Restoran",
      amount: 180,
      type: "Prihod",
      date: "2026-12-17",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Sve");

  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: "",
    category: "Smeštaj",
    amount: "",
    type: "Prihod" as "Prihod" | "Rashod",
  });

  const income = transactions
    .filter((item) => item.type === "Prihod")
    .reduce((sum, item) => sum + item.amount, 0);

  const expenses = transactions
    .filter((item) => item.type === "Rashod")
    .reduce((sum, item) => sum + item.amount, 0);

  const profit = income - expenses;

  const filteredTransactions = transactions.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "Sve" || item.type === filter;

    return matchesSearch && matchesFilter;
  });

  function addTransaction(e: React.FormEvent) {
    e.preventDefault();

    if (!form.title || !form.amount || Number(form.amount) <= 0) {
      alert("Unesite ispravne podatke.");
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now(),
      title: form.title,
      category: form.category,
      amount: Number(form.amount),
      type: form.type,
      date: new Date().toISOString().split("T")[0],
    };

    setTransactions((prev) => [newTransaction, ...prev]);

    setForm({
      title: "",
      category: "Smeštaj",
      amount: "",
      type: "Prihod",
    });

    setShowForm(false);
  }

  const formatMoney = (amount: number) =>
    new Intl.NumberFormat("sr-RS", {
      style: "currency",
      currency: "EUR",
    }).format(amount);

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
              Finansije
            </h1>

            <p className="mt-2 text-slate-500">
              Pregled prihoda, rashoda i finansijskog poslovanja hotela.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
          >
            + Nova transakcija
          </button>
        </div>

        {/* STATISTIKA */}
        <div className="mb-8 grid gap-5 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Ukupni prihodi
            </p>

            <h2 className="mt-3 text-3xl font-bold text-emerald-600">
              {formatMoney(income)}
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Evidentirani prihodi
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Ukupni rashodi
            </p>

            <h2 className="mt-3 text-3xl font-bold text-red-500">
              {formatMoney(expenses)}
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Evidentirani troškovi
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Neto rezultat
            </p>

            <h2
              className={`mt-3 text-3xl font-bold ${
                profit >= 0 ? "text-blue-600" : "text-red-500"
              }`}
            >
              {formatMoney(profit)}
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Prihodi minus rashodi
            </p>
          </div>

        </div>

        {/* NOVA TRANSAKCIJA */}
        {showForm && (
          <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              Dodaj novu transakciju
            </h2>

            <form onSubmit={addTransaction}>
              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Naziv transakcije
                  </label>

                  <input
                    type="text"
                    placeholder="Npr. Plaćanje rezervacije"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Iznos (€)
                  </label>

                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="0.00"
                    value={form.amount}
                    onChange={(e) =>
                      setForm({ ...form, amount: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Kategorija
                  </label>

                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500"
                  >
                    <option>Smeštaj</option>
                    <option>Restoran</option>
                    <option>Plate zaposlenih</option>
                    <option>Režije</option>
                    <option>Održavanje</option>
                    <option>Ostalo</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Vrsta transakcije
                  </label>

                  <select
                    value={form.type}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        type: e.target.value as "Prihod" | "Rashod",
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500"
                  >
                    <option value="Prihod">Prihod</option>
                    <option value="Rashod">Rashod</option>
                  </select>
                </div>

              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Sačuvaj transakciju
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl bg-slate-100 px-6 py-3 font-semibold text-slate-600 hover:bg-slate-200"
                >
                  Otkaži
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TRANSAKCIJE */}
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Finansijske transakcije
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Evidencija svih finansijskih aktivnosti.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                placeholder="Pretraži transakcije..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="rounded-xl border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-xl border border-slate-200 px-4 py-2 outline-none"
              >
                <option value="Sve">Sve transakcije</option>
                <option value="Prihod">Prihodi</option>
                <option value="Rashod">Rashodi</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-sm text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Transakcija</th>
                  <th className="px-6 py-4 font-semibold">Kategorija</th>
                  <th className="px-6 py-4 font-semibold">Datum</th>
                  <th className="px-6 py-4 font-semibold">Vrsta</th>
                  <th className="px-6 py-4 text-right font-semibold">Iznos</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-slate-100 transition hover:bg-slate-50"
                  >
                    <td className="px-6 py-5 font-semibold text-slate-800">
                      {item.title}
                    </td>

                    <td className="px-6 py-5 text-slate-500">
                      {item.category}
                    </td>

                    <td className="px-6 py-5 text-slate-500">
                      {item.date}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          item.type === "Prihod"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-red-50 text-red-500"
                        }`}
                      >
                        {item.type}
                      </span>
                    </td>

                    <td
                      className={`px-6 py-5 text-right font-bold ${
                        item.type === "Prihod"
                          ? "text-emerald-600"
                          : "text-red-500"
                      }`}
                    >
                      {item.type === "Prihod" ? "+" : "-"}
                      {formatMoney(item.amount)}
                    </td>
                  </tr>
                ))}

                {filteredTransactions.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-slate-400"
                    >
                      Nema pronađenih transakcija.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 p-5 text-sm text-slate-400">
            Ukupno transakcija: {filteredTransactions.length}
          </div>

        </div>

        {/* FOOTER */}
        <div className="mt-8 text-center text-sm text-slate-400">
          NUR Management System © 2026
        </div>

      </div>
    </main>
  );
}