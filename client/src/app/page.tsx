"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="liquid-glass p-12 rounded-3xl text-center max-w-2xl w-full"
      >
        <h1 className="text-5xl font-bold mb-6 text-slate-900 tracking-tight">
          SuperApp
        </h1>
        <p className="text-xl text-slate-600 mb-10">
          Your all-in-one platform for Food, Groceries, and Rides.
          Experience the future of convenience.
        </p>

        <div className="flex gap-4 justify-center">
          <Link href="/login">
            <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white">
              Get Started
            </Button>
          </Link>
          <Link href="/about">
            <Button variant="outline" size="lg" className="rounded-full px-8">
              Learn More
            </Button>
          </Link>
        </div>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {['Food', 'Grocery', 'Rides'].map((service, i) => (
          <motion.div
            key={service}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 + 0.3 }}
            className="glass p-6 rounded-2xl text-center"
          >
            <h3 className="text-lg font-semibold">{service}</h3>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
