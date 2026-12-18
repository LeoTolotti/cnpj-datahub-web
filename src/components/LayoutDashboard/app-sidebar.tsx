import { Link } from 'react-router-dom';
import * as React from 'react';

import { NavMain } from '@/components/LayoutDashboard/nav-main';
import { NavUser } from '@/components/LayoutDashboard/nav-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { TextSearch } from 'lucide-react';
import { pathRoutes } from '@/app/routes/paths';

type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  navMain: {
    title: string;
    onClick: () => void;
    icon?: React.ComponentType<{ className?: string }>;
  }[];
};

export function AppSidebar({ navMain, ...props }: AppSidebarProps) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link to={pathRoutes.home}>
                <TextSearch className="!size-5" />
                <span className="text-base font-semibold">CNPJ Datahub</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
