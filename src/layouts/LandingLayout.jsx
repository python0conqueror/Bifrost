import React from 'react';
import { Outlet } from 'react-router-dom';
import { ToastProvider } from '../components/feedback/Toast';

export const LandingLayout = () => {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#0B0F19] text-gray-100 flex flex-col">
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </ToastProvider>
  );
};

export default LandingLayout;
