"use client";

import { motion } from "framer-motion";

export function AnimatedCounter({ value, label }: { value: string; label: string }) {
  return (
    <motion.div
      className="mesh-card p-6"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45 }}
    >
      <div className="text-4xl font-black tracking-tight text-slate-950">{value}</div>
      <div className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</div>
    </motion.div>
  );
}
