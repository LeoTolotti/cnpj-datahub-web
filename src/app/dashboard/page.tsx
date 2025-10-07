import { ActivityComponent } from '@/components/ActivityComponent';
import { AnalysisComponent } from '@/components/AnalysisComponent';
import { DashboardComponent } from '@/components/Dashboard';
import { AppSidebar } from '@/components/LayoutDashboard/app-sidebar';
import { SiteHeader } from '@/components/LayoutDashboard/site-header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import type { Estabelecimento } from '@/services/types';
import { IconClock, IconDashboard, IconStar } from '@tabler/icons-react';
import { useState } from 'react';

export type DataEstabelecimento = {
  search: Record<string, any>;
  data: {
    data: Estabelecimento[];
    hasNextPage?: boolean;
    nextCursor?: string;
  };
} | null;

export default function DashboardPage() {
  const [data, setData] = useState<DataEstabelecimento>(null);
  const [current, setCurrent] = useState<
    'dashboard' | 'favorite' | 'history' | 'analise' | 'activityLog'
  >('dashboard');

  // TODO AJUSTAR AQUI
  const navMain = [
    {
      title: 'Dashboard',
      onClick: () => setCurrent('dashboard'),
      icon: IconDashboard,
    },
    {
      title: 'Favoritos',
      onClick: () => setCurrent('favorite'),
      icon: IconStar,
    },
    {
      title: 'Historico',
      onClick: () => setCurrent('history'),
      icon: IconClock,
    },
    {
      title: 'Analise',
      onClick: () => setCurrent('analise'),
      icon: IconClock,
    },
    {
      title: 'Atividades',
      onClick: () => setCurrent('activityLog'),
      icon: IconClock,
    },
  ];

  return (
    <SidebarProvider
      style={
        {
          '--sidebar-width': 'calc(var(--spacing) * 72)',
          '--header-height': 'calc(var(--spacing) * 12)',
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" navMain={navMain} />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col p-10">
          <div className="@container/main flex flex-1 flex-col gap-2">
            {current === 'dashboard' && (
              <DashboardComponent data={data} setData={setData} />
            )}
            {current === 'favorite' && <div>Favorito</div>}
            {current === 'history' && <div>Histórico</div>}
            {current === 'analise' && <AnalysisComponent />}
            {current === 'activityLog' && <ActivityComponent />}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
