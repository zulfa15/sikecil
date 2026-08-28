import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { MedicalDisclaimer } from '../MedicalDisclaimer';

export const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white flex">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 overflow-y-auto flex flex-col min-h-screen">
        <div className="max-w-6xl mx-auto flex-1 w-full">
          <Outlet />
        </div>
        <div className="max-w-6xl mx-auto w-full">
          <MedicalDisclaimer variant="footer" />
        </div>
      </main>
    </div>
  );
};
