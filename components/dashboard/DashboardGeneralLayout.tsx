'use client';

import { useState } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';
import React from 'react'
import { withRole } from '../withRole';

const DashboardLayout: React.FC<React.PropsWithChildren<{}>> = ({
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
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

export default withRole(DashboardLayout, ['ADMIN','CARRIER','CLIENT','PARTNER_ADMIN','PARTNER_STAFF'])
