import { RefreshCw } from "lucide-react";
import {
  dashboardStats,
  reconciliationTransactions,
} from "@/app/Data";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <main className="min-h-screen w-full bg-[#F9FAF3]">

      {/* HEADER */}
      <header className="border-b-4 border-black px-4 py-5 sm:px-6 lg:px-8">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

          <div>
            <h1 className="text-xl font-bold sm:text-2xl">
              Lagos Bus Service - Zone A
            </h1>

            <p className="mt-1 text-[9px] tracking-[0.15em] text-neutral-600">
              TRANSPORT OVERVIEW • LIVE OPERATIONS
            </p>

          </div>


          {/* SYSTEM STATUS */}
          <Button variant="outline" className="flex w-fit items-center rounded-none gap-2 border-2 border-black px-3 py-1.5 text-[10px] font-bold border-2 border-black shadow-[5px_5px_0px_#111] cursor-pointer hover:translate-x-[-1px] hover:translate-y-[-3px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[4px] active:translate-y-[-1px] active:shadow-none transition-all">
            <span className="h-2 w-2 rounded-full bg-green-500" />

            SYSTEM ONLINE
          </Button>

        </div>

      </header>


      {/* DASHBOARD CONTENT */}
      <div className="w-full p-4 sm:p-6 lg:p-8">

        {/* STAT CARDS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {dashboardStats.map((stat) => (

            <div
              key={stat.label}
              className="
                w-full
                border-2
                border-black
                bg-[#F9FAF3]
                p-3
                shadow-[4px_4px_0px_#111]
                hover:translate-x-[-2px] hover:translate-y-[-4px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all
              "
            >

              <p className="text-[9px] font-bold tracking-[0.15em] text-neutral-600">
                {stat.label}
              </p>

              <p className="mt-1 font-mono text-sm font-bold">
                {stat.value}
              </p>

              <p
                className={`mt-3 font-mono text-[10px] ${stat.type === "positive"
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
        <section className="mt-5 w-full overflow-hidden border-2 border-black shadow-[5px_5px_0px_#111]">

          {/* TITLE */}
          <div className="flex items-center justify-between border-b border-black px-3 py-2">

            <h2 className="text-sm font-bold">
              Live Reconciliation
            </h2>

            <RefreshCw className="h-4 w-4" />

          </div>


          {/* TABLE */}
          <div className="w-full overflow-x-auto">

            <div className="min-w-[600px]">

              {/* TABLE HEADERS */}
              <div className="grid grid-cols-5 border-b border-black bg-[#E9E9E2] px-3 py-2 text-[9px] font-bold tracking-[0.1em]">

                <span>TIME</span>

                <span>TERMINAL ID</span>

                <span>ROUTE</span>

                <span>AMOUNT</span>

                <span>STATUS</span>

              </div>


              {/* TABLE BODY */}
              {reconciliationTransactions.map((transaction) => (

                <div
                  key={`${transaction.time}-${transaction.terminalId}`}
                  className="border-b
                border-neutral-300
                px-3
                py-3
                transition
                hover:bg-[#E9E9E2]"
                >

                  <div className="hidden grid-cols-7 items-center text-[9px] md:grid">

                    <span>
                      {transaction.time}
                    </span>

                    <span>
                      {transaction.terminalId}
                    </span>

                    <span>
                      {transaction.route}
                    </span>

                    <span>
                      {transaction.amount}
                    </span>

                    <span
                      className={
                        transaction.status === "SUCCESS"
                          ? "font-bold text-green-500"
                          : "font-bold text-red-500"
                      }
                    >
                      {transaction.status}
                    </span>

                  </div>

                </div>

              ))}

            </div>

          </div>


          {/* FOOTER */}
          <button
            className="
              w-full
              border-t
              border-black
              py-2
              text-center
              font-mono
              text-[10px]
              transition
              hover:bg-yellow-500
              active:bg-yellow-400
            "
          >
            View All Transactions
          </button>

        </section>

      </div>

    </main>
  );
}