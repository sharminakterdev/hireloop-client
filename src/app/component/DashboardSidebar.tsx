"use client";

import Link from "next/link";
import {
  Bookmark,
  BriefcaseBusiness,
  Building2,
  FileText,
  LayoutDashboard,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Users,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useSession } from "@/lib/auth-client";

type Role = "seeker" | "recruiter" | "admin";

type MenuItem = {
  id: string;
  name: string;
  url: string;
  icon: LucideIcon;
};

const menuItemsByRole: Record<Role, MenuItem[]> = {
  seeker: [
    { id: "dashboard", name: "Dashboard", url: "/dashboard/seeker", icon: LayoutDashboard },
    { id: "find-jobs", name: "Find Jobs", url: "/jobs", icon: Search },
    { id: "applications", name: "My Applications", url: "/dashboard/seeker/applications", icon: FileText },
    { id: "saved-jobs", name: "Saved Jobs", url: "/dashboard/seeker/saved-jobs", icon: Bookmark },
    { id: "profile", name: "My Profile", url: "/dashboard/seeker/profile", icon: UserRound },
  ],
  recruiter: [
    { id: "dashboard", name: "Dashboard", url: "/dashboard/recruiter", icon: LayoutDashboard },
    { id: "jobs", name: "My Jobs", url: "/dashboard/recruiter/jobs", icon: BriefcaseBusiness },
    { id: "post-job", name: "Post a Job", url: "/dashboard/recruiter/jobs/new", icon: Plus },
    { id: "candidates", name: "Candidates", url: "/dashboard/recruiter/candidates", icon: Users },
    { id: "company", name: "Company Profile", url: "/dashboard/recruiter/company", icon: Building2 },
  ],
  admin: [
    { id: "dashboard", name: "Dashboard", url: "/dashboard/admin", icon: LayoutDashboard },
    { id: "users", name: "Manage Users", url: "/dashboard/admin/users", icon: Users },
    { id: "jobs", name: "Manage Jobs", url: "/dashboard/admin/jobs", icon: BriefcaseBusiness },
    { id: "applications", name: "Applications", url: "/dashboard/admin/applications", icon: FileText },
    { id: "settings", name: "Settings", url: "/dashboard/admin/settings", icon: Settings },
    { id: "security", name: "Security", url: "/dashboard/admin/security", icon: ShieldCheck },
  ],
};

function isRole(role: unknown): role is Role {
  return role === "seeker" || role === "recruiter" || role === "admin";
}

export function DashboardSidebar() {
  const { data: session, isPending } = useSession();

  console.log("SESSION:", session);
  console.log("USER ROLE:", session?.user?.role);

  const sessionRole = session?.user?.role;
  const role = isRole(sessionRole) ? sessionRole : "seeker";



  return (
    <Sidebar aria-busy={isPending}>
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {menuItemsByRole[role].map((item) => (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton render={<Link href={item.url} />}>
                  <item.icon />
                  <span>{item.name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}