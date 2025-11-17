import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { SidebarProvider } from '@/components/ui/sidebar';
import { isAuthenticated } from '@/lib/api';
import { AppSidebar } from './Sidebar';
import { Header } from './Header';
import { Footer } from './Footer';

export const AppLayout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated, redirect to login if not
    if (!isAuthenticated()) {
      navigate('/login');
    }
  }, [navigate]);

  // Don't render the layout if user is not authenticated
  if (!isAuthenticated()) {
    return null;
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          <Header />
          <main className="flex-1 p-4 md:p-6">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </SidebarProvider>
  );
};