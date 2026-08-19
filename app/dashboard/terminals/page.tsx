"use client";

import {
  Plus,
  Search,
  Wifi,
  Battery,
  MoreHorizontal,
  Smartphone,
} from "lucide-react";

import { terminals, terminalStats } from "@/app/Data";


export default function TerminalsPage() {
  return (
    <main className="min-h-screen min-w-0 bg-[#F9FAF3]">

      {/* HEADER */}

      <header className="border-b-2 border-black px-4 py-4 sm:px-6 lg:px-8">

        <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h1 className="text-xl font-bold sm:text-2xl">
              Terminal Management
            </h1>

            <p className="mt-1 text-[9px] tracking-[0.15em] text-neutral-600">
              Manage, monitor, and assign point-of-sale terminals.
            </p>
          </div>


          {/* HEADER ACTIONS */}

          <div className="flex min-w-0 flex-col gap-2 sm:flex-row">

            {/* SEARCH */}

            <div className="flex h-9 min-w-0 flex-1 items-center border-2 border-black bg-white px-2 sm:flex-none">

              <Search className="mr-2 h-3.5 w-3.5" />

              <input
                type="text"
                placeholder="Search Terminals..."
                className="min-w-0 w-full bg-transparent text-xs outline-none sm:w-40"
              />

            </div>


            {/* ADD TERMINAL */}

            <button
              className="
                flex h-9 items-center justify-center gap-2
                border-2 border-black
                bg-yellow-400
                px-4
                text-[10px]
                font-bold
                shadow-[3px_3px_0px_#111]
                hover:translate-x-[-1px] hover:translate-y-[-3px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[4px] active:translate-y-[-1px] active:shadow-none transition-all
              "
            >
              <Plus className="h-3.5 w-3.5" />

              <span>
                Register New Terminal
              </span>
            </button>

          </div>

        </div>

      </header>


      {/* CONTENT */}

      <div className="p-4 sm:p-6 lg:p-8">


        {/* STAT CARDS */}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {terminalStats.map((stat) => (
            <div
              key={stat.label}
              className={`
                border-2
                p-3
                shadow-[4px_4px_0px_#111]
                hover:translate-x-[-2px] hover:translate-y-[-4px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all
                ${stat.type === "offline"
                  ? "border-red-400 bg-[#FFF5F5]"
                  : "border-black bg-[#F9FAF3]"
                }
              `}
            >

              <p className="text-[8px] font-bold tracking-[0.12em] text-neutral-600">
                {stat.label}
              </p>

              <p className="mt-1 font-mono text-2xl font-bold">
                {stat.value}
              </p>


              {/* STAT ICON */}

              <div className="mt-2">

                {stat.type === "online" && (
                  <Wifi className="h-4 w-4 text-green-500" />
                )}

                {stat.type === "offline" && (
                  <Wifi className="h-4 w-4 text-red-500" />
                )}

                {stat.type === "battery" && (
                  <Battery className="h-4 w-4" />
                )}

                {stat.type === "total" && (
                  <Smartphone className="h-4 w-4 text-neutral-500" />
                )}

              </div>

            </div>
          ))}

        </section>


        {/* TERMINAL TABLE */}

        <section className="mt-5 overflow-hidden border-2 border-black shadow-[5px_5px_0px_#111]">

          {/* TABLE HEADER */}

          <div className="hidden grid-cols-7 border-b border-black bg-[#E9E9E2] px-3 py-2 text-[8px] font-bold tracking-[0.1em] md:grid">

            <span className="min-w-0">TERMINAL ID</span>

            <span>STATUS</span>

          <span className="min-w-0">ASSIGNED ROUTE</span>

          <span className="hidden lg:block">ROUTE ID</span>

          <span className="min-w-0">LAST TRANSACTION</span>

            <span>BATTERY</span>

          <span className="hidden lg:block">TAKES</span>

          </div>


          {/* TERMINALS */}

          {terminals.map((terminal) => (

            <div
              key={terminal.id}
              className="
                border-b
                border-neutral-300
                px-3
                py-3
                transition
                hover:bg-[#E9E9E2]
              "
            >

              {/* DESKTOP */}

              <div className="hidden min-w-0 grid-cols-5 items-center gap-x-2 text-[9px] md:grid lg:grid-cols-7">

                <span className="min-w-0 truncate font-mono font-bold">
                  {terminal.id}
                </span>


                <span>
                  <StatusBadge status={terminal.status} />
                </span>


                <span className="min-w-0 truncate">
                  {terminal.assignedRoute}
                </span>


                <span className="hidden font-mono lg:block">
                  {terminal.routeId}
                </span>


                <span className="min-w-0 truncate">
                  {terminal.lastTransaction}
                </span>


                <span>
                  {terminal.battery}
                </span>


                <span className="hidden lg:block">
                  {terminal.taps}
                </span>

              </div>


              {/* MOBILE */}

              <div className="space-y-2 md:hidden">

                <div className="flex items-center justify-between">

                  <span className="font-mono text-xs font-bold">
                    {terminal.id}
                  </span>

                  <StatusBadge status={terminal.status} />

                </div>


                <div className="grid grid-cols-2 gap-2 text-[9px]">

                  <div>
                    <p className="font-bold text-neutral-500">
                      ROUTE
                    </p>

                    <p>
                      {terminal.assignedRoute}
                    </p>
                  </div>


                  <div>
                    <p className="font-bold text-neutral-500">
                      BATTERY
                    </p>

                    <p>
                      {terminal.battery}
                    </p>
                  </div>


                  <div>
                    <p className="font-bold text-neutral-500">
                      LAST TRANSACTION
                    </p>

                    <p>
                      {terminal.lastTransaction}
                    </p>
                  </div>


                  <div>
                    <p className="font-bold text-neutral-500">
                      TAPS
                    </p>

                    <p>
                      {terminal.taps}
                    </p>
                  </div>

                </div>

              </div>

            </div>

          ))}


          {/* FOOTER */}

          <div className="flex items-center justify-between px-3 py-2">

            <span className="font-mono text-[9px] text-neutral-500">
              Showing {terminals.length} terminals
            </span>

            <button className="p-1 transition hover:bg-yellow-400">
              <MoreHorizontal className="h-4 w-4" />
            </button>

          </div>

        </section>

      </div>

    </main>
  );
}


/* STATUS BADGE */

function StatusBadge({
  status,
}: {
  status: string;
}) {
  const styles = {
    ONLINE: "bg-green-500 text-black",
    OFFLINE: "bg-red-500 text-white",
    DISABLED: "bg-neutral-300 text-neutral-600",
  };

  return (
    <span
      className={`
        inline-flex
        px-2
        py-0.5
        text-[7px]
        font-bold
        ${styles[status as keyof typeof styles]}
      `}
    >
      {status}
    </span>
  );
}