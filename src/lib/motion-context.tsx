'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const MotionMountedContext = createContext(false);

/**
 * Provides `isMounted` state to child components so they can safely
 * differentiate between SSR/hydration (false) and post-mount (true).
 *
 * Usage: wrap your animated content tree with <MotionMountedProvider>,
 * then call `useMotionMounted()` inside any motion component to decide
 * whether to apply an `initial` animation prop.
 */
export function MotionMountedProvider({ children }: { children: ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
  setIsMounted(true);
  /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  return (
    <MotionMountedContext.Provider value={isMounted}>
      {children}
    </MotionMountedContext.Provider>
  );
}

/**
 * Returns `true` only after the component has mounted on the client.
 * During SSR and hydration it returns `false`.
 *
 * Use it to conditionally pass `initial` to framer-motion elements:
 *   initial={mounted ? { opacity: 0 } : false}
 */
export function useMotionMounted(): boolean {
  return useContext(MotionMountedContext);
}