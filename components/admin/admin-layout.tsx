'use client';

import { AdminSidebar } from './admin-sidebar';
import { ReactNode } from 'react';

export function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-cream">
      <AdminSidebar />
      <main className="flex-1 ml-64 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
