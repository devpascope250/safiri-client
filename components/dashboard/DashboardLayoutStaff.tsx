'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';
import React from 'react'
import { withRole } from '../withRole';
import { socketService } from '@/lib/socketService';
import { useAuth } from '@/context/AuthContext';
const DashboardLayoutStaff: React.FC<React.PropsWithChildren<{}>> = ({
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  useEffect(() => {
    if (user?.token) {
      socketService.initialize(user?.token);
    }

    return () => {
      socketService.disconnect();
    };
  }, [user?.token]);
  return (
    <div className="h-screen flex overflow-hidden bg-gray-100">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      <div className="flex-1 overflow-auto focus:outline-none">
        <Header setSidebarOpen={setSidebarOpen} />
        {children}
      </div>
    </div>
  );
}

export default withRole(DashboardLayoutStaff, ['PARTNER_STAFF'])
