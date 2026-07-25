import React from 'react';
import { Outlet } from 'react-router-dom';

export const LandingLayout = () => {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-gray-100 flex flex-col">
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
};

export default LandingLayout;
