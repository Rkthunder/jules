"use client"

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Shield, DollarSign, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AdminDashboard() {
  const [activeView, setActiveView] = useState('users');

  const stats = [
    { label: 'Total Users', value: '1,284', icon: Users, color: 'text-blue-500' },
    { label: 'Total Revenue', value: '₹45,200', icon: DollarSign, color: 'text-green-500' },
    { label: 'Active Rides', value: '42', icon: Activity, color: 'text-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <header className="mb-12 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Admin Control</h1>
          <p className="text-slate-500">Manage platform roles and commissions</p>
        </div>
        <Button className="bg-slate-900 text-white rounded-xl">Generate Report</Button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-4 mb-4">
              <div className={`${stat.color} bg-slate-50 p-3 rounded-2xl`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-slate-500 font-medium">{stat.label}</span>
            </div>
            <div className="text-3xl font-bold">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Role Management Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h2 className="font-bold text-xl">User Role Management</h2>
          <div className="flex gap-2">
            <Button variant="ghost" className="rounded-lg">All</Button>
            <Button variant="ghost" className="rounded-lg">Pending</Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-sm border-b border-slate-50">
                <th className="px-6 py-4 font-medium">User</th>
                <th className="px-6 py-4 font-medium">Current Role</th>
                <th className="px-6 py-4 font-medium">Joined</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900">John Doe</div>
                    <div className="text-xs">john@example.com</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">
                      Customer
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">Oct 12, 2023</td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="outline" size="sm" className="rounded-lg">Change Role</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
