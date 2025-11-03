'use client';

import { ReactNode, useState, useEffect } from 'react';
import AdminSidebar from '@/components/admin/layout/admin-sidebar';
import AdminNavbar from '@/components/admin/layout/admin-navbar';
import { ProtectedRoute } from '@/components/auth/protected-route';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Handle responsive behavior
  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 1024; // lg breakpoint
      setIsMobile(mobile);
      
      // Auto-collapse sidebar on mobile
      if (mobile) {
        setIsSidebarCollapsed(true);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <ProtectedRoute requireAdmin={true}>
      <div className="min-h-screen bg-gray-50">
        {/* Sidebar */}
        <AdminSidebar 
          isCollapsed={isSidebarCollapsed} 
          onToggle={handleSidebarToggle} 
        />
        
        {/* Main content area */}
        <div className={`
          transition-all duration-300 ease-in-out
          ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}
          ${isMobile ? 'ml-0' : ''}
        `}>
          {/* Top navigation */}
          <AdminNavbar 
            onSidebarToggle={handleSidebarToggle}
            isSidebarCollapsed={isSidebarCollapsed}
          />
          
          {/* Page content */}
          <main className="p-6">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}