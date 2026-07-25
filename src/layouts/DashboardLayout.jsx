import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import CollapsibleSidebar from '../components/layout/CollapsibleSidebar';
import Breadcrumb from '../components/layout/Breadcrumb';
import CommandPalette from '../components/layout/CommandPalette';
import FloatingAIButton from '../components/ai/FloatingAIButton';
import AIAssistantWidget from '../components/ai/AIAssistantWidget';
import Modal from '../components/feedback/Modal';
import PageTransition from '../components/layout/PageTransition';
import { ToastProvider } from '../components/feedback/Toast';

export const DashboardLayout = () => {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isAIDrawerOpen, setIsAIDrawerOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#0B0F19] text-gray-100 flex flex-col font-sans selection:bg-blue-500/30 selection:text-blue-200">
        {/* Top Navbar */}
        <Navbar
          onOpenCommandPalette={() => setIsCommandOpen(true)}
          onToggleMobileSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        />

        <div className="flex flex-1 relative">
          {/* Collapsible Sidebar (Desktop + Mobile Drawer) */}
          <CollapsibleSidebar
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />

          {/* Scrollable Content Container */}
          <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full space-y-6">
            <Breadcrumb />
            <PageTransition>
              <Outlet />
            </PageTransition>
          </main>
        </div>

        {/* Global Command Palette (⌘K) */}
        <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />

        {/* Floating AI Button */}
        <FloatingAIButton onClick={() => setIsAIDrawerOpen(true)} />

        {/* AI Assistant Modal/Drawer */}
        <Modal
          isOpen={isAIDrawerOpen}
          onClose={() => setIsAIDrawerOpen(false)}
          title="BIFROST Intelligence Core"
        >
          <AIAssistantWidget className="border-none bg-transparent shadow-none p-0" />
        </Modal>
      </div>
    </ToastProvider>
  );
};

export default DashboardLayout;
