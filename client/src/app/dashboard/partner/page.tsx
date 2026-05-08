"use client"

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, MessageCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PartnerDashboard() {
  const [isOnline, setIsOnline] = useState(false);

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Partner Mode</h1>
          <p className="text-slate-400 text-sm">Status: {isOnline ? 'Online' : 'Offline'}</p>
        </div>
        <button
          onClick={() => setIsOnline(!isOnline)}
          className={`relative w-16 h-8 rounded-full transition-colors duration-300 ${isOnline ? 'bg-green-500' : 'bg-slate-700'}`}
        >
          <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${isOnline ? 'translate-x-8' : ''}`} />
        </button>
      </header>

      {isOnline ? (
        <div className="space-y-6">
          {/* Active Job Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-800 p-6 rounded-3xl border border-slate-700"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="bg-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">New Ride Request</span>
                <h2 className="text-xl font-bold mt-2">Pickup at Apple Store</h2>
                <p className="text-slate-400 text-sm">2.4 km away • ₹180.00</p>
              </div>
              <div className="bg-slate-700 p-3 rounded-2xl">
                <Navigation className="text-primary" />
              </div>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1 bg-green-600 hover:bg-green-700 rounded-2xl py-6 font-bold">Accept Job</Button>
              <Button variant="ghost" className="flex-1 bg-slate-700 hover:bg-slate-600 rounded-2xl py-6 font-bold text-white">Decline</Button>
            </div>
          </motion.div>

          {/* Map Placeholder */}
          <div className="h-96 bg-slate-800 rounded-3xl overflow-hidden relative border border-slate-700">
             <div className="absolute inset-0 flex items-center justify-center text-slate-500 italic">
               Mapbox Live Tracking Active...
             </div>
          </div>
        </div>
      ) : (
        <div className="h-[70vh] flex flex-col items-center justify-center text-center px-10">
          <div className="bg-slate-800 p-8 rounded-full mb-6">
            <CheckCircle className="w-12 h-12 text-slate-600" />
          </div>
          <h2 className="text-xl font-bold mb-2">You're currently offline</h2>
          <p className="text-slate-400">Go online to start receiving ride requests and delivery orders.</p>
        </div>
      )}

      {/* Stats Footer */}
      <div className="fixed bottom-8 left-6 right-6 grid grid-cols-2 gap-4">
        <div className="bg-slate-800/50 backdrop-blur-md p-4 rounded-2xl border border-slate-700">
          <p className="text-xs text-slate-500 uppercase font-bold">Today's Earnings</p>
          <p className="text-lg font-bold">₹0.00</p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-md p-4 rounded-2xl border border-slate-700">
          <p className="text-xs text-slate-500 uppercase font-bold">Total Jobs</p>
          <p className="text-lg font-bold">0</p>
        </div>
      </div>
    </div>
  );
}
