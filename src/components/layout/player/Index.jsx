import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import PlayerSidebar from "./PlayerSidebar";
import { Outlet } from "react-router";

export default function PlayerLayout() {
  return (
    <SidebarProvider style={{ "--sidebar-width": "350px" }}>
      <PlayerSidebar />
      <main className="flex-1">
        <SidebarTrigger className="fixed top-0 -righ-10 bg-white" />
        <Outlet />
      </main>
    </SidebarProvider>
  )
}
