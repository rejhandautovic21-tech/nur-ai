"use client";

import { useState } from "react";

type Order = {
  id: number;
  table: number;
  guest: string;
  items: string;
  amount: number;
  status: "Nova" | "U pripremi" | "Poslužena" | "Plaćena";
  time: string;
};

type MenuItem = {
  id: number;
  name: string;
  category: string;
  price: number;
};

export default function RestaurantPage() {
  const [orders, setOrders] = useState<Order[]>([
    { id: 1, table: 1, guest: "Marko Petrović", items: "Pasta Carbonara", amount: 14, status: "Nova", time: "12:30" },
    { id: 2, table: 3, guest: "Ana Jovanović", items: "Pizza Margherita", amount: 12, status: "U pripremi", time: "12:35" },
    { id: 3, table: 5, guest: "Nikola Marković", items: "Grilovana piletina", amount: 18, status: "Poslužena", time: "12:40" },
    { id: 4, table: 2, guest: "Jelena Nikolić", items: "Cezar salata", amount: 11, status: "Plaćena", time: "12:45" },
  ]);

  const [menu, setMenu] = useState<MenuItem[]>([
    { id: 1, name: "Pizza Margherita", category: "Glavna jela", price: 12 },
    { id: 2, name: "Pasta Carbonara", category: "Glavna jela", price: 14 },
    { id: 3, name: "Grilovana piletina", category: "Glavna jela", price: 18 },
    { id: 4, name: "Cezar salata", category: "Salate", price: 11 },
    { id: 5, name: "Čokoladna torta", category: "Deserti", price: 7 },
    { id: 6, name: "Sveža limunada", category: "Pića", price: 4 },
  ]);

  const [showOrderForm, setShowOrderForm] = useState(false);
  const [showMenuForm, setShowMenuForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Sve");

  const [orderForm, setOrderForm] = useState({
    table: "",
    guest: "",
    items: "",
    amount: "",
  });

  const [menuForm, setMenuForm] = useState({
    name: "",
    category: "Glavna jela",
    price: "",
  });

  const revenue = orders
    .filter((order) => order.status === "Plaćena")
    .reduce((sum, order) => sum + order.amount, 0);

  const activeOrders = orders.filter(
    (order) => order.status !== "Plaćena"
  ).length;

  const preparingOrders = orders.filter(
    (order) => order.status === "U pripremi"
  ).length;

  const occupiedTables = new Set(
    orders
      .filter((order) => order.status !== "Plaćena")
      .map((order) => order.table)
  ).size;

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.guest.toLowerCase().includes(search.toLowerCase()) ||
      order.items.toLowerCase().includes(search.toLowerCase()) ||
      String(order.table).includes(search);

    const matchesFilter =
      filter === "Sve" || order.status === filter;

    return matchesSearch && matchesFilter;
  });

  function addOrder(e: React.FormEvent) {
    e.preventDefault();

    if (
      !orderForm.table ||
      !orderForm.guest.trim() ||
      !orderForm.items.trim() ||
      !orderForm.amount ||
      Number(orderForm.amount) <= 0
    ) {
      alert("Popunite sva polja ispravnim podacima.");
      return;
    }

    const tableNumber = Number(orderForm.table);

    const occupied = orders.some(
      (order) =>
        order.table === tableNumber && order.status !== "Plaćena"
    );

    if (occupied) {
      alert("Ovaj sto već ima aktivnu porudžbinu.");
      return;
    }

    const newOrder: Order = {
      id: Date.now(),
      table: tableNumber,
      guest: orderForm.guest,
      items: orderForm.items,
      amount: Number(orderForm.amount),
      status: "Nova",
      time: new Date().toLocaleTimeString("sr-RS", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setOrders((previous) => [newOrder, ...previous]);

    setOrderForm({
      table: "",
      guest: "",
      items: "",
      amount: "",
    });

    setShowOrderForm(false);
  }

  function addMenuItem(e: React.FormEvent) {
    e.preventDefault();

    if (
      !menuForm.name.trim() ||
      !menuForm.price ||
      Number(menuForm.price) <= 0
    ) {
      alert("Unesite naziv jela i ispravnu cenu.");
      return;
    }

    const newItem: MenuItem = {
      id: Date.now(),
      name: menuForm.name,
      category: menuForm.category,
      price: Number(menuForm.price),
    };

    setMenu((previous) => [newItem, ...previous]);

    setMenuForm({
      name: "",
      category: "Glavna jela",
      price: "",
    });

    setShowMenuForm(false);
  }

  function changeStatus(id: number, status: Order["status"]) {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );
  }

  function statusStyle(status: Order["status"]) {
    switch (status) {
      case "Nova":
        return "bg-amber-50 text-amber-600";
      case "U pripremi":
        return "bg-blue-50 text-blue-600";
      case "Poslužena":
        return "bg-purple-50 text-purple-600";
      case "Plaćena":
        return "bg-emerald-50 text-emerald-600";
    }
  }

  const money = (amount: number) =>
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
              Restaurant
            </h1>

            <p className="mt-2 text-slate-500">
              Upravljanje restoranom, stolovima, porudžbinama i jelovnikom.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowMenuForm(!showMenuForm)}
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              + Dodaj jelo
            </button>

            <button
              onClick={() => setShowOrderForm(!showOrderForm)}
              className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700"
            >
              + Nova porudžbina
            </button>
          </div>
        </div>

        {/* STATISTIKA */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Prihod restorana</p>
            <h2 className="mt-3 text-3xl font-bold text-emerald-600">
              {money(revenue)}
            </h2>
            <p className="mt-2 text-sm text-slate-400">Plaćene porudžbine</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Aktivne porudžbine</p>
            <h2 className="mt-3 text-3xl font-bold text-blue-600">
              {activeOrders}
            </h2>
            <p className="mt-2 text-sm text-slate-400">Porudžbine na obradi</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">U pripremi</p>
            <h2 className="mt-3 text-3xl font-bold text-orange-500">
              {preparingOrders}
            </h2>
            <p className="mt-2 text-sm text-slate-400">Kuhinja trenutno radi</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Zauzeti stolovi</p>
            <h2 className="mt-3 text-3xl font-bold text-purple-600">
              {occupiedTables}
            </h2>
            <p className="mt-2 text-sm text-slate-400">Od 12 stolova</p>
          </div>

        </div>

        {/* FORMA ZA PORUDŽBINU */}
        {showOrderForm && (
          <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              Nova porudžbina
            </h2>

            <form onSubmit={addOrder}>
              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Broj stola
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={orderForm.table}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, table: e.target.value })
                    }
                    placeholder="Npr. 4"
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Ime gosta
                  </label>
                  <input
                    value={orderForm.guest}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, guest: e.target.value })
                    }
                    placeholder="Ime gosta"
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Poručena jela
                  </label>
                  <input
                    value={orderForm.items}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, items: e.target.value })
                    }
                    placeholder="Npr. Pizza i limunada"
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Ukupan iznos (€)
                  </label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={orderForm.amount}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, amount: e.target.value })
                    }
                    placeholder="0.00"
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500"
                  />
                </div>

              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Sačuvaj porudžbinu
                </button>

                <button
                  type="button"
                  onClick={() => setShowOrderForm(false)}
                  className="rounded-xl bg-slate-100 px-6 py-3 font-semibold text-slate-600"
                >
                  Otkaži
                </button>
              </div>
            </form>
          </div>
        )}

        {/* FORMA ZA JELOVNIK */}
        {showMenuForm && (
          <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              Dodavanje jela u jelovnik
            </h2>

            <form onSubmit={addMenuItem}>
              <div className="grid gap-5 md:grid-cols-3">

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Naziv jela
                  </label>
                  <input
                    value={menuForm.name}
                    onChange={(e) =>
                      setMenuForm({ ...menuForm, name: e.target.value })
                    }
                    placeholder="Naziv jela"
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Kategorija
                  </label>
                  <select
                    value={menuForm.category}
                    onChange={(e) =>
                      setMenuForm({ ...menuForm, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none"
                  >
                    <option>Glavna jela</option>
                    <option>Predjela</option>
                    <option>Salate</option>
                    <option>Deserti</option>
                    <option>Pića</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-600">
                    Cena (€)
                  </label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={menuForm.price}
                    onChange={(e) =>
                      setMenuForm({ ...menuForm, price: e.target.value })
                    }
                    placeholder="0.00"
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500"
                  />
                </div>

              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Sačuvaj jelo
                </button>

                <button
                  type="button"
                  onClick={() => setShowMenuForm(false)}
                  className="rounded-xl bg-slate-100 px-6 py-3 font-semibold text-slate-600"
                >
                  Otkaži
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STOLOVI */}
        <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Pregled stolova
          </h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {Array.from({ length: 12 }, (_, index) => {
              const tableNumber = index + 1;
              const occupied = orders.some(
                (order) =>
                  order.table === tableNumber &&
                  order.status !== "Plaćena"
              );

              return (
                <div
                  key={tableNumber}
                  className={`rounded-xl border p-5 text-center ${
                    occupied
                      ? "border-orange-200 bg-orange-50"
                      : "border-emerald-200 bg-emerald-50"
                  }`}
                >
                  <div className="text-2xl font-bold text-slate-800">
                    {tableNumber}
                  </div>
                  <p
                    className={`mt-2 text-sm font-semibold ${
                      occupied ? "text-orange-600" : "text-emerald-600"
                    }`}
                  >
                    {occupied ? "Zauzet" : "Slobodan"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* PORUDŽBINE */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Porudžbine
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Pregled i upravljanje porudžbinama restorana.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Pretraži porudžbine..."
                className="rounded-xl border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-xl border border-slate-200 px-4 py-2 outline-none"
              >
                <option value="Sve">Sve porudžbine</option>
                <option value="Nova">Nove</option>
                <option value="U pripremi">U pripremi</option>
                <option value="Poslužena">Poslužene</option>
                <option value="Plaćena">Plaćene</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-sm text-slate-500">
                <tr>
                  <th className="px-6 py-4">Sto</th>
                  <th className="px-6 py-4">Gost</th>
                  <th className="px-6 py-4">Porudžbina</th>
                  <th className="px-6 py-4">Vreme</th>
                  <th className="px-6 py-4">Iznos</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Promena</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-slate-100 hover:bg-slate-50"
                  >
                    <td className="px-6 py-5 font-bold text-slate-800">
                      Sto {order.table}
                    </td>

                    <td className="px-6 py-5 text-slate-600">
                      {order.guest}
                    </td>

                    <td className="px-6 py-5 text-slate-600">
                      {order.items}
                    </td>

                    <td className="px-6 py-5 text-slate-500">
                      {order.time}
                    </td>

                    <td className="px-6 py-5 font-bold text-slate-800">
                      {money(order.amount)}
                    </td>

                    <td className="px-6 py-5">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(order.status)}`}>
                        {order.status}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          changeStatus(
                            order.id,
                            e.target.value as Order["status"]
                          )
                        }
                        className="rounded-lg border border-slate-200 p-2 text-sm outline-none"
                      >
                        <option value="Nova">Nova</option>
                        <option value="U pripremi">U pripremi</option>
                        <option value="Poslužena">Poslužena</option>
                        <option value="Plaćena">Plaćena</option>
                      </select>
                    </td>
                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                      Nema pronađenih porudžbina.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 p-5 text-sm text-slate-400">
            Ukupno porudžbina: {filteredOrders.length}
          </div>
        </div>

        {/* JELOVNIK */}
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-6">
            <h2 className="text-xl font-bold text-slate-900">
              Hotelski jelovnik
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Pregled jela, kategorija i cena.
            </p>
          </div>

          <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
            {menu.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-100 p-5 transition hover:border-blue-200 hover:shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  {item.category}
                </p>

                <h3 className="mt-2 font-bold text-slate-800">
                  {item.name}
                </h3>

                <p className="mt-3 text-xl font-bold text-emerald-600">
                  {money(item.price)}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 p-5 text-sm text-slate-400">
            Ukupno stavki u jelovniku: {menu.length}
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-slate-400">
          NUR Management System © 2026
        </div>

      </div>
    </main>
  );
}