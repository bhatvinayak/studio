import { Dashboard } from '@/components/dashboard';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';

export default function Home() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          <Header />
          <SidebarInset>
            <Dashboard />
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
