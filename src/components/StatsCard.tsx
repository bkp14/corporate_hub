import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  trend?: string;
}

export function StatsCard({ label, value, icon: Icon, color, trend }: StatsCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="p-8 glass rounded-[2rem] border border-slate-100 space-y-4 shadow-sm hover:shadow-md transition-all"
    >
      <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center`}>
        <Icon className="w-8 h-8" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{label}</p>
        <div className="flex items-baseline gap-2">
          <p className="text-4xl font-black text-indigo-950">{value}</p>
          {trend && (
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              {trend}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
