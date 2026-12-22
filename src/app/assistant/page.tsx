"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  text: string;
};

type Room = {
  number: string;
  type: string;
  status: "Slobodna" | "Zauzeta" | "Čišćenje";
  price: number;
};

type Reservation = {
  guest: string;
  room: string;
  date: string;
  status: string;
};

type Guest = {
  name: string;
  email: string;
  visits: number;
};

type Task = {
  title: string;
  priority: string;
  status: string;
};

const initialRooms: Room[] = [
  { number: "101", type: "Standard", status: "Zauzeta", price: 70 },
  { number: "102", type: "Deluxe", status: "Slobodna", price: 110 },
  { number: "103", type: "Standard", status: "Slobodna", price: 70 },
  { number: "104", type: "Suite", status: "Zauzeta", price: 180 },
  { number: "105", type: "Deluxe", status: "Čišćenje", price: 110 },
  { number: "106", type: "Suite", status: "Slobodna", price: 180 },
];

const initialReservations: Reservation[] = [
  { guest: "Marko Petrović", room: "101", date: "2026-12-22", status: "Potvrđena" },
  { guest: "Ana Jovanović", room: "104", date: "2026-12-23", status: "Potvrđena" },
  { guest: "Nikola Ilić", room: "102", date: "2026-12-24", status: "Na čekanju" },
];

const initialGuests: Guest[] = [
  { name: "Marko Petrović", email: "marko@email.com", visits: 4 },
  { name: "Ana Jovanović", email: "ana@email.com", visits: 2 },
  { name: "Nikola Ilić", email: "nikola@email.com", visits: 1 },
];

const initialTasks: Task[] = [
  { title: "Čišćenje sobe 105", priority: "Visok", status: "U toku" },
  { title: "Priprema sobe 102", priority: "Normalan", status: "Završeno" },
  { title: "Provera hotelskog lobija", priority: "Normalan", status: "Na čekanju" },
];

const suggestions = [
  "Analiziraj poslovanje hotela",
  "Prikaži slobodne sobe",
  "Koliki je naš profit?",
  "Prikaži rezervacije",
  "Prikaži podatke o gostima",
  "Šta nije očišćeno?",
  "Analiziraj zaposlene",
  "Pripremi dnevni izveštaj",
];

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text:
        "Zdravo! Ja sam NUR AI, tvoj digitalni hotelski asistent.\n\n" +
        "Mogu da ti pomognem u upravljanju hotelom, analiziranju finansija, rezervacijama, gostima, sobama, zaposlenima, restoranu i mnogim drugim poslovima.\n\n" +
        "Izaberi neku od predloženih komandi ili napiši svoje pitanje.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [rooms, setRooms] = useState(initialRooms);
  const [reservations, setReservations] = useState(initialReservations);
  const [guests, setGuests] = useState(initialGuests);
  const [tasks, setTasks] = useState(initialTasks);

  const [orders, setOrders] = useState([
    { table: "1", item: "Doručak", status: "U pripremi" },
    { table: "3", item: "Kafa", status: "Posluženo" },
  ]);

  function addMessage(role: "user" | "assistant", text: string) {
    setMessages((prev) => [...prev, { role, text }]);
  }

  function getResponse(question: string): string {
    const q = question.toLowerCase();

    // 1. POMOĆ I SPISAK FUNKCIJA
    if (
      q.includes("pomoć") ||
      q.includes("šta možeš") ||
      q.includes("funkcije") ||
      q.includes("komande")
    ) {
      return [
        "NUR AI – CENTAR MOGUĆNOSTI",
        "",
        "🏨 HOTEL:",
        "• Analiza poslovanja",
        "• Pregled soba i popunjenosti",
        "• Pregled rezervacija",
        "• Pregled gostiju",
        "",
        "💰 FINANSIJE:",
        "• Prihodi, rashodi i profit",
        "• Finansijska analiza",
        "• Prepoznavanje troškova",
        "",
        "👥 ZAPOSLENI:",
        "• Pregled zaposlenih",
        "• Organizacija zadataka",
        "",
        "🧹 DOMAĆINSTVO:",
        "• Pregled čišćenja",
        "• Kontrola zadataka",
        "",
        "🍽 RESTORAN:",
        "• Pregled porudžbina",
        "• Stanje stolova",
        "",
        "📊 ANALITIKA:",
        "• Dnevni izveštaji",
        "• Poslovne preporuke",
        "• Analiza rezultata",
        "",
        "💬 KOMUNIKACIJA:",
        "• Pisanje mejlova",
        "• Odgovori gostima",
        "• Prevođenje",
        "",
        "Postavi pitanje prirodnim jezikom.",
      ].join("\n");
    }

    // 2. SOBE
    if (
      q.includes("sob") ||
      q.includes("popunjenost") ||
      q.includes("slobodn")
    ) {
      const free = rooms.filter((r) => r.status === "Slobodna");
      const occupied = rooms.filter((r) => r.status === "Zauzeta");
      const cleaning = rooms.filter((r) => r.status === "Čišćenje");

      return [
        "🏨 ANALIZA HOTELSKIH SOBA",
        "",
        `Ukupan broj soba: ${rooms.length}`,
        `Slobodne sobe: ${free.length}`,
        `Zauzete sobe: ${occupied.length}`,
        `Sobe na čišćenju: ${cleaning.length}`,
        "",
        "SLOBODNE SOBE:",
        ...free.map((r) => `Soba ${r.number} – ${r.type} – ${r.price} €`),
        "",
        "ZAUZETE SOBE:",
        ...occupied.map((r) => `Soba ${r.number} – ${r.type}`),
        "",
        "SOBE ZA ČIŠĆENJE:",
        ...cleaning.map((r) => `Soba ${r.number}`),
      ].join("\n");
    }

    // 3. REZERVACIJE
    if (
      q.includes("rezervacij") ||
      q.includes("booking") ||
      q.includes("dolazak") ||
      q.includes("odlazak")
    ) {
      return [
        "📅 PREGLED REZERVACIJA",
        "",
        `Ukupno rezervacija: ${reservations.length}`,
        `Potvrđene: ${reservations.filter((r) => r.status === "Potvrđena").length}`,
        `Na čekanju: ${reservations.filter((r) => r.status === "Na čekanju").length}`,
        "",
        ...reservations.map(
          (r, i) =>
            `${i + 1}. ${r.guest}\nSoba: ${r.room}\nDatum: ${r.date}\nStatus: ${r.status}`
        ),
        "",
        "Napomena: Ovo su demonstracione rezervacije.",
      ].join("\n");
    }

    // 4. GOSTI
    if (
      q.includes("gost") ||
      q.includes("klijent") ||
      q.includes("vip")
    ) {
      return [
        "👤 BAZA GOSTIJU",
        "",
        `Ukupno gostiju: ${guests.length}`,
        "",
        ...guests.map(
          (g, i) =>
            `${i + 1}. ${g.name}\nEmail: ${g.email}\nBroj poseta: ${g.visits}`
        ),
        "",
        "NUR preporuka: Razmotri posebne pogodnosti za goste koji se često vraćaju.",
      ].join("\n");
    }

    // 5. FINANSIJE
    if (
      q.includes("finans") ||
      q.includes("profit") ||
      q.includes("prihod") ||
      q.includes("zarad") ||
      q.includes("rashod") ||
      q.includes("trošak") ||
      q.includes("trosak")
    ) {
      const revenue = 18500;
      const expenses = 7200;
      const profit = revenue - expenses;

      return [
        "💰 FINANSIJSKA ANALIZA",
        "",
        `Ukupni prihodi: ${revenue.toLocaleString("sr-RS")} €`,
        `Ukupni rashodi: ${expenses.toLocaleString("sr-RS")} €`,
        `Operativni rezultat: ${profit.toLocaleString("sr-RS")} €`,
        "",
        `Marža rezultata: ${((profit / revenue) * 100).toFixed(1)}%`,
        "",
        "📈 ANALIZA:",
        "Poslovanje prema demonstracionim podacima pokazuje pozitivan rezultat.",
        "",
        "💡 PREPORUKE:",
        "• Prati troškove energije i održavanja.",
        "• Analiziraj cene soba tokom sezone.",
        "• Povećaj direktne rezervacije.",
        "• Prati profitabilnost restorana.",
        "",
        "Napomena: Iznosi su demonstracioni, nisu stvarni finansijski podaci hotela.",
      ].join("\n");
    }

    // 6. ZAPOSLENI
    if (
      q.includes("zaposlen") ||
      q.includes("radnik") ||
      q.includes("osoblje") ||
      q.includes("smene") ||
      q.includes("smjena")
    ) {
      return [
        "👥 ORGANIZACIJA ZAPOSLENIH",
        "",
        "Primer organizacije hotelskog tima:",
        "",
        "• Recepcija – prijava i odjava gostiju",
        "• Domaćinstvo – održavanje soba",
        "• Restoran – usluživanje gostiju",
        "• Menadžment – kontrola poslovanja",
        "• Održavanje – tehnička podrška",
        "",
        "NUR preporuka:",
        "Organizuj raspored tako da svako odeljenje ima dovoljno zaposlenih tokom perioda najveće popunjenosti.",
        "",
        "Napomena: Stvarni raspored zaposlenih još nije povezan sa bazom podataka.",
      ].join("\n");
    }

    // 7. DOMAĆINSTVO
    if (
      q.includes("čišćen") ||
      q.includes("ciscen") ||
      q.includes("higijen") ||
      q.includes("domaćinstv") ||
      q.includes("domacinstv")
    ) {
      return [
        "🧹 HOUSEKEEPING – PREGLED",
        "",
        `Ukupno zadataka: ${tasks.length}`,
        `Završeno: ${tasks.filter((t) => t.status === "Završeno").length}`,
        `U toku: ${tasks.filter((t) => t.status === "U toku").length}`,
        `Na čekanju: ${tasks.filter((t) => t.status === "Na čekanju").length}`,
        "",
        "ZADACI:",
        ...tasks.map(
          (t) => `• ${t.title}\n  Prioritet: ${t.priority}\n  Status: ${t.status}`
        ),
      ].join("\n");
    }

    // 8. RESTORAN
    if (
      q.includes("restoran") ||
      q.includes("porudžbin") ||
      q.includes("porudzbin") ||
      q.includes("hrana") ||
      q.includes("sto ")
    ) {
      return [
        "🍽 RESTORAN – PREGLED",
        "",
        `Ukupno porudžbina: ${orders.length}`,
        "",
        ...orders.map(
          (o) =>
            `Sto ${o.table}\nPorudžbina: ${o.item}\nStatus: ${o.status}`
        ),
        "",
        "NUR preporuka: Prati vreme pripreme i zadovoljstvo gostiju.",
      ].join("\n");
    }

    // 9. IZVEŠTAJI
    if (
      q.includes("izveštaj") ||
      q.includes("izvjestaj") ||
      q.includes("report")
    ) {
      return [
        "📊 DNEVNI POSLOVNI IZVEŠTAJ",
        "",
        "HOTEL:",
        `Ukupan broj soba: ${rooms.length}`,
        `Slobodne sobe: ${rooms.filter((r) => r.status === "Slobodna").length}`,
        "",
        "REZERVACIJE:",
        `Ukupno: ${reservations.length}`,
        "",
        "GOSTI:",
        `Ukupno u demonstracionoj evidenciji: ${guests.length}`,
        "",
        "DOMAĆINSTVO:",
        `Zadaci: ${tasks.length}`,
        "",
        "RESTORAN:",
        `Porudžbine: ${orders.length}`,
        "",
        "Izveštaj je napravljen na osnovu demonstracionih podataka.",
      ].join("\n");
    }

    // 10. PREPORUKE
    if (
      q.includes("preporuk") ||
      q.includes("savet") ||
      q.includes("poboljš") ||
      q.includes("poboljs")
    ) {
      return [
        "💡 NUR POSLOVNE PREPORUKE",
        "",
        "1. POVEĆANJE PRIHODA",
        "Razmotri sezonske cene i posebne pakete usluga.",
        "",
        "2. ZADOVOLJSTVO GOSTIJU",
        "Prati recenzije i brzo rešavaj žalbe.",
        "",
        "3. EFIKASNOST ZAPOSLENIH",
        "Organizuj jasne zadatke i odgovornosti.",
        "",
        "4. TROŠKOVI",
        "Redovno analiziraj potrošnju energije i nabavku.",
        "",
        "5. REZERVACIJE",
        "Podstakni goste da rezervišu direktno preko hotela.",
        "",
        "Ovo su opšte preporuke, a ne analiza stvarnih podataka.",
      ].join("\n");
    }

    // 11. MEJLOVI
    if (
      q.includes("mejl") ||
      q.includes("email") ||
      q.includes("e-mail")
    ) {
      return [
        "📩 POMOĆ PRI PISANJU MEJLOVA",
        "",
        "Mogu da pripremim:",
        "• Potvrdu rezervacije",
        "• Poruku dobrodošlice",
        "• Odgovor na žalbu",
        "• Ponudu za smeštaj",
        "• Zahvalnicu nakon boravka",
        "• Obaveštenje o promeni rezervacije",
        "",
        "Napiši kome šalješ mejl i šta želiš da poručiš.",
        "Pripremiću profesionalan tekst.",
      ].join("\n");
    }

    // 12. PREVOD
    if (
      q.includes("prevedi") ||
      q.includes("prevod") ||
      q.includes("translate")
    ) {
      return [
        "🌍 JEZIČKA POMOĆ",
        "",
        "Napiši tekst koji želiš da prevedeš i navedi jezik.",
        "",
        "Mogu da pomognem sa:",
        "• Engleskim",
        "• Nemačkim",
        "• Turskim",
        "• Francuskim",
        "• Italijanskim",
        "• Španskim",
        "• Srpskim i drugim jezicima.",
      ].join("\n");
    }

    // 13. MARKETING
    if (
      q.includes("marketing") ||
      q.includes("reklam") ||
      q.includes("instagram") ||
      q.includes("promocij")
    ) {
      return [
        "📣 HOTELSKI MARKETING",
        "",
        "Mogu da pomognem u pripremi:",
        "• Instagram objava",
        "• Facebook kampanja",
        "• Promotivnih ponuda",
        "• Sezonskih paketa",
        "• Tekstova za hotelski sajt",
        "• Opisa hotelskih soba",
        "• Reklamnih slogana",
        "",
        "NUR savet:",
        "Predstavi iskustvo boravka, ne samo cenu sobe.",
      ].join("\n");
    }

    // 14. POZDRAVI
    if (
      q.includes("zdravo") ||
      q.includes("ćao") ||
      q.includes("cao") ||
      q.includes("dobar dan")
    ) {
      return "Zdravo! 👋 Tu sam da ti pomognem. Šta danas radimo u hotelu?";
    }

    // 15. NEPOZNATO PITANJE
    return [
      "Razumem šta želiš da saznaš. 🤝",
      "",
      "Za ovaj zahtev još nemam povezanu posebnu funkciju.",
      "",
      "Mogu da ti pomognem sa:",
      "• Rezervacijama i gostima",
      "• Sobama i popunjenošću",
      "• Finansijskom analizom",
      "• Zaposlenima",
      "• Domaćinstvom",
      "• Restoranom",
      "• Izveštajima",
      "• Marketingom i komunikacijom",
      "",
      "Za slobodan razgovor o bilo kojoj temi i izvršavanje složenih zadataka povezaćemo NUR sa pravim AI modelom.",
    ].join("\n");
  }

  function sendMessage(text?: string) {
    const question = (text ?? input).trim();

    if (!question || loading) return;

    addMessage("user", question);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const response = getResponse(question);
      addMessage("assistant", response);
      setLoading(false);
    }, 500);
  }

  return (
    <main className="min-h-screen bg-[#080d18] p-4 text-white md:p-8">
      <div className="mx-auto max-w-6xl">

        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-2xl">
                ✦
              </div>
              <div>
                <h1 className="text-3xl font-bold">NUR AI</h1>
                <p className="text-sm text-violet-300">
                  Intelligent Hotel Assistant
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Digitalni asistent za upravljanje hotelskim poslovanjem.
            </p>
          </div>

          <div className="rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3">
            <div className="flex items-center gap-2 text-sm text-green-400">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Demo sistem aktivan
            </div>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">

          <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#111827]">

            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <div>
                <h2 className="font-semibold">Razgovor sa NUR AI</h2>
                <p className="text-xs text-gray-400">
                  Hotelski digitalni konsultant
                </p>
              </div>
              <button
                onClick={() =>
                  setMessages([
                    {
                      role: "assistant",
                      text: "Novi razgovor je započet. Kako mogu da pomognem?",
                    },
                  ])
                }
                className="rounded-lg bg-white/10 px-3 py-2 text-xs hover:bg-white/20"
              >
                Novi razgovor
              </button>
            </div>

            <div className="flex h-[520px] flex-col gap-4 overflow-y-auto p-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`max-w-[90%] whitespace-pre-wrap rounded-2xl p-4 text-sm leading-7 ${
                    message.role === "user"
                      ? "ml-auto bg-violet-600 text-white"
                      : "mr-auto border border-white/10 bg-[#1b2638] text-gray-100"
                  }`}
                >
                  {message.role === "assistant" && (
                    <div className="mb-2 font-bold text-violet-300">
                      ✦ NUR AI
                    </div>
                  )}
                  {message.text}
                </div>
              ))}

              {loading && (
                <div className="mr-auto rounded-xl bg-[#1b2638] p-4 text-sm text-violet-300">
                  NUR AI analizira zahtev...
                </div>
              )}
            </div>

            <div className="border-t border-white/10 p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Napiši šta želiš da NUR AI uradi..."
                  className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#080d18] px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-xl bg-violet-600 px-5 py-3 font-semibold hover:bg-violet-500 disabled:opacity-50"
                >
                  Pošalji
                </button>
              </form>
              <p className="mt-2 text-center text-xs text-gray-500">
                NUR AI Demo • Podaci nisu povezani sa stvarnim hotelom.
              </p>
            </div>
          </section>

          <aside className="space-y-4">

            <div className="rounded-2xl border border-white/10 bg-[#111827] p-4">
              <h3 className="mb-4 font-semibold">⚡ Brze komande</h3>

              <div className="space-y-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => sendMessage(suggestion)}
                    className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-left text-sm text-gray-300 transition hover:border-violet-500 hover:bg-violet-500/10"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111827] p-4">
              <h3 className="mb-3 font-semibold">🧠 Moduli asistenta</h3>

              <div className="space-y-3 text-sm text-gray-300">
                <p>🏨 Hotel Management</p>
                <p>📅 Reservations</p>
                <p>👤 Guest Management</p>
                <p>💰 Financial Intelligence</p>
                <p>👥 Employee Management</p>
                <p>🧹 Housekeeping</p>
                <p>🍽 Restaurant Management</p>
                <p>📊 Business Analytics</p>
                <p>📩 Communication</p>
                <p>🌍 Translation</p>
                <p>📣 Marketing</p>
              </div>
            </div>

            <div className="rounded-2xl border border-violet-500/30 bg-violet-500/10 p-4">
              <h3 className="mb-2 font-semibold text-violet-300">
                NUR Intelligence
              </h3>
              <p className="text-xs leading-6 text-gray-300">
                Sledeća faza je povezivanje pravog AI modela, baze podataka,
                hotelskih funkcija i sigurnog sistema dozvola.
              </p>
            </div>

          </aside>
        </div>
      </div>
    </main>
  );
}