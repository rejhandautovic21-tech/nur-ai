
"use client";

const monthlyData = [
  { month: "Jan", revenue: 12500, expenses: 7200 },
  { month: "Feb", revenue: 14800, expenses: 8100 },
  { month: "Mar", revenue: 17200, expenses: 9200 },
  { month: "Apr", revenue: 15900, expenses: 8700 },
  { month: "Maj", revenue: 21300, expenses: 11200 },
  { month: "Jun", revenue: 25800, expenses: 13500 },
  { month: "Jul", revenue: 32400, expenses: 15800 },
  { month: "Avg", revenue: 35800, expenses: 17200 },
  { month: "Sep", revenue: 28900, expenses: 14100 },
  { month: "Okt", revenue: 22400, expenses: 11900 },
  { month: "Nov", revenue: 18600, expenses: 9800 },
  { month: "Dec", revenue: 31200, expenses: 14500 },
];

const departments = [
  { name: "Smeštaj", revenue: 68400, percentage: 85 },
  { name: "Restoran", revenue: 42300, percentage: 65 },
  { name: "Wellness", revenue: 18700, percentage: 45 },
  { name: "Dodatne usluge", revenue: 12400, percentage: 30 },
];

const formatMoney = (value: number) =>
  new Intl.NumberFormat("sr-RS", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);

export default function ReportsPage() {
  const totalRevenue = monthlyData.reduce(
    (sum, item) => sum + item.revenue,
    0
  );

  const totalExpenses = monthlyData.reduce(
    (sum, item) => sum + item.expenses,
    0
  );

  const profit = totalRevenue - totalExpenses;

  const profitMargin = (profit / totalRevenue) * 100;

  const maxRevenue = Math.max(
    ...monthlyData.map((item) => item.revenue)
  );

  const card =
    "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm";

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-800 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">

        <header>
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            NUR MANAGEMENT SYSTEM
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            Izveštaji i analitika
          </h1>

          <p className="mt-2 text-slate-500">
            Analiza poslovanja, finansija i hotelskih performansi.
          </p>
        </header>

        {/* FINANCIAL STATISTICS */}

        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <div className={card}>
            <p className="text-sm text-slate-500">Ukupni prihodi</p>
            <h2 className="mt-4 text-2xl font-bold text-green-600">
              {formatMoney(totalRevenue)}
            </h2>
            <p className="mt-2 text-xs text-slate-400">
              Godišnji prihod
            </p>
          </div>

          <div className={card}>
            <p className="text-sm text-slate-500">Ukupni rashodi</p>
            <h2 className="mt-4 text-2xl font-bold text-red-500">
              {formatMoney(totalExpenses)}
            </h2>
            <p className="mt-2 text-xs text-slate-400">
              Godišnji troškovi
            </p>
          </div>

          <div className={card}>
            <p className="text-sm text-slate-500">Neto dobit</p>
            <h2 className="mt-4 text-2xl font-bold text-blue-600">
              {formatMoney(profit)}
            </h2>
            <p className="mt-2 text-xs text-slate-400">
              Prihodi umanjeni za rashode
            </p>
          </div>

          <div className={card}>
            <p className="text-sm text-slate-500">Profitna marža</p>
            <h2 className="mt-4 text-2xl font-bold text-purple-600">
              {profitMargin.toFixed(1)}%
            </h2>
            <p className="mt-2 text-xs text-slate-400">
              Profitabilnost hotela
            </p>
          </div>

        </section>

        {/* HOTEL STATISTICS */}

        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {[
            { label: "Rezervacije", value: "1.284", icon: "📅" },
            { label: "Registrovani gosti", value: "2.416", icon: "👥" },
            { label: "Popunjenost soba", value: "78%", icon: "🏨" },
            { label: "Prosečna cena noćenja", value: "€112", icon: "💶" },
          ].map((item) => (
            <div key={item.label} className={card}>
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">
                  {item.label}
                </p>
                <span className="text-2xl">{item.icon}</span>
              </div>

              <h2 className="mt-4 text-3xl font-bold">
                {item.value}
              </h2>
            </div>
          ))}

        </section>

        {/* REVENUE CHART */}

        <section className={card}>
          <h2 className="text-xl font-bold">
            Finansijski pregled
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Mesečno poređenje prihoda i rashoda.
          </p>

          <div className="my-7 flex gap-6 text-sm">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-blue-600" />
              Prihodi
            </span>

            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-orange-400" />
              Rashodi
            </span>
          </div>

          <div className="flex h-64 items-end justify-between gap-2 border-b border-slate-200">

            {monthlyData.map((item) => (
              <div
                key={item.month}
                className="flex h-full min-w-0 flex-1 flex-col items-center justify-end"
              >
                <div className="flex h-[90%] w-full items-end justify-center gap-1">

                  <div
                    title={"Prihodi: " + formatMoney(item.revenue)}
                    className="w-1/2 rounded-t-md bg-blue-600"
                    style={{
                      height:
                        (item.revenue / maxRevenue) * 100 + "%",
                    }}
                  />

                  <div
                    title={"Rashodi: " + formatMoney(item.expenses)}
                    className="w-1/2 rounded-t-md bg-orange-400"
                    style={{
                      height:
                        (item.expenses / maxRevenue) * 100 + "%",
                    }}
                  />

                </div>

                <span className="mt-3 text-xs text-slate-500">
                  {item.month}
                </span>
              </div>
            ))}

          </div>
        </section>

        {/* DEPARTMENT PERFORMANCE */}

        <section className={card}>
          <h2 className="text-xl font-bold">
            Poslovanje po sektorima
          </h2>

          <p className="mb-7 mt-2 text-sm text-slate-500">
            Pregled prihoda različitih hotelskih sektora.
          </p>

          <div className="space-y-7">

            {departments.map((department) => (
              <div key={department.name}>

                <div className="mb-2 flex justify-between gap-3">
                  <span className="font-medium">
                    {department.name}
                  </span>

                  <span className="font-semibold">
                    {formatMoney(department.revenue)}
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{
                      width: department.percentage + "%",
                    }}
                  />
                </div>

              </div>
            ))}

          </div>
        </section>

        {/* GUEST STATISTICS */}

        <section className="grid gap-5 md:grid-cols-3">

          <div className={card}>
            <p className="text-sm text-slate-500">Novi gosti</p>
            <h2 className="mt-4 text-3xl font-bold">846</h2>
          </div>

          <div className={card}>
            <p className="text-sm text-slate-500">Povratni gosti</p>
            <h2 className="mt-4 text-3xl font-bold">1.125</h2>
          </div>

          <div className={card}>
            <p className="text-sm text-slate-500">VIP gosti</p>
            <h2 className="mt-4 text-3xl font-bold">445</h2>
          </div>

        </section>

        <footer className="border-t border-slate-200 pt-6 text-center text-sm text-slate-400">
          NUR Hotel Management System © 2026
        </footer>

      </div>
    </main>
  );
}
