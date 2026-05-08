"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Utensils, Bike, User, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState('food');

  const tabs = [
    { id: 'food', icon: Utensils, label: 'Food' },
    { id: 'grocery', icon: ShoppingBag, label: 'Grocery' },
    { id: 'rides', icon: Bike, label: 'Rides' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <header className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-tight">SuperApp</h1>
        <div className="flex gap-4 items-center">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="w-5 h-5" />
          </Button>
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
            <User className="w-6 h-6 text-slate-500" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 max-w-7xl mx-auto pb-32">
        {children}
      </main>

      {/* Bottom Navigation (Unified Dashboard) */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 liquid-glass px-6 py-3 rounded-full flex gap-8 items-center z-50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex flex-col items-center gap-1 transition-all",
              activeTab === tab.id ? "text-primary scale-110" : "text-slate-500"
            )}
          >
            <tab.icon className="w-6 h-6" />
            <span className="text-xs font-medium">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
