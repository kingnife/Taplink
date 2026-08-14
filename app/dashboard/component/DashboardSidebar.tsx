"use client";

import Link from "next/link";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { mainNavItems, bottomNavItems } from "@/app/Data";

export function DashboardSidebar() {
  return (
    <Sidebar collapsible="none" className="border-r border-black bg-[#F9FAF3] h-screen border-5 border-y-none border-black shadow-[6px_6px_0px_0px_#000000]">
      {/* LOGO / HEADER */}

      <SidebarHeader className="border-b border-black bg-[#F9FAF3] p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center border-2 border-black">
            T
          </div>

          <div>
            <p className="text-sm font-bold">TAPLINE</p>

            <p className="text-[9px] tracking-widest text-neutral-500">
              MERCHANT
            </p>
          </div>
        </div>
      </SidebarHeader>

      {/* MAIN NAVIGATION */}

      <SidebarContent className="bg-[#F9FAF3]">
        <SidebarMenu>
          {mainNavItems.map((item) => {
            const Icon = item.icon;

            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  className="h-11 rounded-none px-4 hover:bg-[#E8E8E0]"
                  onClick={() => {
                    window.location.href = item.url;
                  }}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>

      {/* BOTTOM */}

      <SidebarFooter className="bg-[#F9FAF3] p-3">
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
            transition
            hover:bg-yellow-300
          "
        >
          New Payment Link
        </button>

        <div className="border-t border-dashed border-neutral-400 pt-3">
          <SidebarMenu>
            {bottomNavItems.map((item) => {
              const Icon = item.icon;

              return (
                <SidebarMenuButton
                  className="h-11 rounded-none px-4 hover:bg-[#E8E8E0]"
                  onClick={() => {
                    window.location.href = item.url;
                  }}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </SidebarMenuButton>
              );
            })}
          </SidebarMenu>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
