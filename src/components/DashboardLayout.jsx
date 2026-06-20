import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#0F172A] overflow-hidden select-none">
      {/* Dynamic Navigation Sidebar */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Panel Viewport */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Core Navbar Diagnostics */}
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        {/* Scrollable Nested Views */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-950/20 p-6">
          <div className="max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
