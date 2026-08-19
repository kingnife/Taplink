"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { mainNavItems, bottomNavItems } from "@/app/Data";

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      collapsible="offcanvas"
    >
      {/* LOGO / HEADER */}

      <SidebarHeader className="border-none bg-black p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center border-2 border-black text-white">
            T
          </div>

          <div>
            <p className="text-sm text-white font-bold">TAPLINE</p>

            <p className="text-[9px] text-white tracking-widest text-neutral-500">
              MERCHANT
            </p>
          </div>
        </div>
      </SidebarHeader>


      {/* MAIN NAVIGATION */}

      <SidebarContent className="bg-black">
        <SidebarMenu>
          {mainNavItems.map((item) => {
            const Icon = item.icon;

            const isActive = pathname === item.url;

            return (
              <SidebarMenuItem key={item.title}>
                <Link
                  href={item.url}
                  className={`
                    flex h-11 w-full items-center gap-2 text-white
                    rounded-none px-4
                    border
                    transition-all duration-200
                    ${isActive
                      ? "border-black border-r-2 bg-amber-400 text-black"
                      : "border-transparent transition transition hover:border-black transition hover:border-r-30 hover:bg-amber-400"
                    }
                  `}
                >
                  <Icon className="h-5 w-5 text-white" />

                  <span>{item.title}</span>
                </Link>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>


      {/* BOTTOM */}

      <SidebarFooter className="bg-black p-3">

        {/* NEW PAYMENT LINK */}

        <button
          className="
            mb-4
            h-9
            w-full
            border-2
            border-black
            bg-yellow-400
            text-xs
            font-bold
            shadow-[3px_3px_0px_#111]
            hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all
          "
        >
          New Payment Link
        </button>


        {/* BOTTOM NAV */}

        <div className="border-t border-dashed border-neutral-400 pt-3">
          <SidebarMenu>

            {bottomNavItems.map((item) => {
              const Icon = item.icon;

              const isActive = pathname === item.url;

              return (
                <SidebarMenuItem key={item.title}>
                  <Link
                    href={item.url}
                    className={`
                      flex h-11 w-full items-center gap-2 text-white
                      rounded-none px-4
                      transition-all duration-200
                      ${isActive
                        ? "border-black border-r-2 bg-amber-400 text-black"
                        : "border-transparent transition transition hover:border-black transition hover:border-r-30 hover:bg-amber-400"
                      }
                    `}
                  >
                    <Icon className="text-white h-4 w-4" />

                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuItem>
              );
            })}

          </SidebarMenu>
        </div>

      </SidebarFooter>
    </Sidebar>
  );
}