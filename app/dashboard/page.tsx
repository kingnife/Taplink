import {
  RefreshCw,
} from "lucide-react";

const stats = [
  {
    label: "TODAY'S SALES",
    value: "₦2,450,000.00",
    description: "+12.5% vs yesterday",
    type: "positive",
  },
  {
    label: "SUCCESSFUL TAPS",
    value: "99.6%",
    description: "45,210 Total Taps",
    type: "positive",
  },
  {
    label: "ACTIVE TERMINALS",
    value: "124/128",
    description: "4 Offline - Action Required",
    type: "negative",
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#F9FAF3]">

      {/* HEADER */}
      <header className="border-b-4 border-black px-8 py-5">

        <div className="flex items-start justify-between">

          <div>

            <h1 className="text-3xl font-bold tracking-tight">
              Lagos Bus Service - Zone A
            </h1>

            <p className="mt-1 text-[10px] font-medium tracking-[0.2em] text-neutral-600">
              TRANSPORT OVERVIEW • LIVE OPERATIONS
            </p>

          </div>


          {/* SYSTEM STATUS */}
          <div className="flex items-center gap-2 border-2 border-black px-3 py-1.5 text-[10px] font-bold">

            <span className="h-2 w-2 rounded-full bg-green-500" />

            SYSTEM ONLINE

          </div>

        </div>

      </header>


      {/* DASHBOARD CONTENT */}
      <div className="p-8">

        {/* STAT CARDS */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {stats.map((stat) => (

            <div
              key={stat.label}
              className="border-2 border-black bg-[#F9FAF3] p-3 shadow-[4px_4px_0px_#111]"
            >

              <p className="text-[9px] font-bold tracking-[0.15em] text-neutral-600">
                {stat.label}
              </p>

              <p className="mt-1 font-mono text-sm font-bold">
                {stat.value}
              </p>

              <p
                className={`mt-3 font-mono text-[10px] ${
                  stat.type === "positive"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {stat.type === "positive" && "↗ "}

                {stat.description}
              </p>

            </div>

          ))}

        </section>


        {/* RECONCILIATION */}
        <section className="mt-5 border-2 border-black shadow-[5px_5px_0px_#111]">

          {/* TITLE */}
          <div className="flex items-center justify-between border-b border-black px-3 py-2">

            <h2 className="text-sm font-bold">
              Live Reconciliation
            </h2>

            <RefreshCw className="h-4 w-4" />

          </div>


          {/* TABLE HEADERS */}
          <div className="grid grid-cols-5 border-b border-black bg-[#E9E9E2] px-3 py-2 text-[9px] font-bold tracking-[0.1em]">

            <span>TIME</span>

            <span>TERMINAL ID</span>

            <span>ROUTE</span>

            <span>AMOUNT</span>

            <span>STATUS</span>

          </div>


          {/* TABLE BODY */}
          <div className="min-h-8 px-3 py-2">

          </div>


          {/* FOOTER */}
          <button className="w-full border-t border-black py-2 text-center font-mono text-[10px] hover:bg-yellow-400">
            View All Transactions
          </button>

        </section>

      </div>

    </main>
  );
}