import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

import { DashboardSidebar } from "../component/DashboardSidebar"

const layoutDashboard = ({ children }: { children: React.ReactNode }) => {
    return (
    <SidebarProvider>
    <DashboardSidebar/>
      <main>
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  )
}
export default layoutDashboard;