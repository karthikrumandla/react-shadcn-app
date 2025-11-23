import { cn } from '@/lib/utils';
import { Outlet } from 'react-router-dom';

interface MainContentProps {
  isSidebarOpen: boolean;
}

export function MainContent({ isSidebarOpen }: MainContentProps) {
  return (
    <main className={cn(
      "flex-1 overflow-auto transition-all duration-300 min-w-0",
      isSidebarOpen ? "md:ml-0" : "md:ml-20"
    )}>
      <div className="w-full max-w-full">
        <Outlet />
      </div>
    </main>
  );
}