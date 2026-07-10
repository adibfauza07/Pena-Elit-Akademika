'use client';

import { motion } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';

export function TemplateSkeleton() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="h-16 bg-white/80 border-b border-border/30" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-4">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-9 w-24 rounded-full" />
          ))}
        </div>
        <div className="flex gap-3 mt-4">
          <Skeleton className="h-11 flex-1 max-w-sm rounded-xl" />
          <Skeleton className="h-11 w-32 rounded-xl" />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl overflow-hidden border border-border/30 shadow-sm"
            >
              <Skeleton className="h-40 w-full rounded-none" />
              <div className="p-5 space-y-3">
                <Skeleton className="h-3 w-20 rounded-full" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-3/4" />
                <div className="flex gap-4 pt-2">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-border/30">
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-9 w-28 rounded-xl" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DashboardSkeleton({ type }: { type: 'user' | 'admin' }) {
  return (
    <div className="min-h-screen bg-cream flex">
      <div className={`w-64 shrink-0 ${type === 'admin' ? 'bg-charcoal' : 'bg-white'} border-r border-border/30 p-4 hidden lg:block`}>
        <Skeleton className="h-10 w-40 mb-8 rounded-lg" />
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-10 w-full mb-1 rounded-xl" />
        ))}
      </div>
      <div className="flex-1 p-6 lg:p-8">
        <Skeleton className="h-8 w-48 mb-6 rounded-lg" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-10 w-32 mb-4 rounded-lg" />
        <div className="bg-white rounded-xl border border-border/30 overflow-hidden">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full border-b border-border/20 last:border-0" />
          ))}
        </div>
      </div>
    </div>
  );
}