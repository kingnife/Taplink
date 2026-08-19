import { DashboardSidebar } from "./component/DashboardSidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function DashboardLayout({ children }) {
  return (
    <SidebarProvider defaultOpen={true}>
      <DashboardSidebar />

      <SidebarInset>
        <header className="flex h-12 items-center border-b-2 border-black px-3">
          <SidebarTrigger aria-label="Toggle sidebar" />
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}