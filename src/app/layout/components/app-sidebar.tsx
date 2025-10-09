"use client";

import * as React from "react";
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  FolderOpenDot,
  Frame,
  GalleryVerticalEnd,
  GitBranch,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
  UsersRound,
} from "lucide-react";

import { NavMain } from "./nav-main";
import { NavProjects } from "./nav-projects";
import { NavUser } from "./nav-user";
import { TeamSwitcher } from "./team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

const data = {
   navMain: [
      {
         title: 'dashboard',
         url: '/dashboard',
         icon: SquareTerminal,
         isActive: true,
      },
      {
         title: 'projects',
         url: '/projects',
         icon: FolderOpenDot,
         isActive: true,
      },
      {
         title: 'tasks',
         url: '/tasks',
         icon: GitBranch,
         isActive: true,
      },
      {
         title: 'users',
         url: '/users',
         icon: UsersRound,
         isActive: true,
      },
   ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher/>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects/>
      </SidebarContent>
      <SidebarFooter>
        <NavUser/>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
