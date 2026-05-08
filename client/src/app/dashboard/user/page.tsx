"use client"

import DashboardLayout from '@/components/DashboardLayout';
import { motion } from 'framer-motion';
import { Search, MapPin } from 'lucide-react';

export default function UserDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Address Picker */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-4 rounded-2xl flex items-center gap-3"
        >
          <MapPin className="text-primary w-5 h-5" />
          <span className="font-medium text-slate-700">Home - 123 Apple Street, Cupertino</span>
        </motion.div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for food, groceries or destinations..."
            className="w-full bg-white/50 backdrop-blur-md border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Categories / Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Healthy', color: 'bg-green-100' },
            { name: 'Fast Food', color: 'bg-orange-100' },
            { name: 'Essentials', color: 'bg-blue-100' },
            { name: 'Bike Ride', color: 'bg-purple-100' },
          ].map((cat) => (
            <motion.div
              whileHover={{ scale: 1.02 }}
              key={cat.name}
              className={`${cat.color} p-6 rounded-3xl cursor-pointer`}
            >
              <h4 className="font-bold text-slate-800">{cat.name}</h4>
            </motion.div>
          ))}
        </div>

        {/* Recommendations */}
        <section>
          <h2 className="text-2xl font-bold mb-4">Recommended for you</h2>
          <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="min-w-[280px] glass rounded-3xl overflow-hidden">
                <div className="h-40 bg-slate-200"></div>
                <div className="p-4">
                  <h3 className="font-bold">Apple Cafe</h3>
                  <p className="text-sm text-slate-500">Coffee • Pastries • 15-20 min</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
