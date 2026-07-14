'use client';

import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { useAppStore } from '@/store/app-store';
import { AnimatePresence, motion } from 'framer-motion';

const WA_LINK =
  'https://wa.me/6281770450775?text=Halo%20Pena%20Elit%20Akademika%2C%20saya%20ingin%20bertanya%20tentang%20layanan%20Anda.';

export function WhatsAppButton() {
  const { currentView } = useAppStore();
  const [visible, setVisible] = useState(false);
  const [showBadge, setShowBadge] = useState(true);
  const [hasClicked, setHasClicked] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dismiss badge after 8 seconds or after first click
  useEffect(() => {
    const timer = setTimeout(() => setShowBadge(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    if (!hasClicked) {
      setHasClicked(true);
      setShowBadge(false);
    }
    window.open(WA_LINK, '_blank', 'noopener');
  };

  const isHidden =
    currentView === 'user-dashboard' ||
    currentView === 'admin-dashboard' ||
    currentView === 'login' ||
    currentView === 'register';

  if (isHidden) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40, x: 20 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 40, x: 20 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed bottom-20 right-6 z-40"
        >
          <Tooltip>
            <TooltipTrigger asChild>
              <motion.button
                onClick={handleClick}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-[0_8px_30px_rgba(37,211,102,0.45)] transition-shadow duration-300"
                style={{ backgroundColor: '#25D366' }}
                aria-label="Chat via WhatsApp"
              >
                {/* Pulse ring animation */}
                <span className="wa-pulse-ring" />

                <MessageCircle className="w-7 h-7 text-white fill-white/20 relative z-10" />

                {/* Unread badge */}
                <AnimatePresence>
                  {showBadge && !hasClicked && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                      className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center shadow-md z-20 border-2 border-white"
                    >
                      1
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </TooltipTrigger>
            <TooltipContent side="left" sideOffset={10}>
              <span className="text-xs font-medium">Chat via WhatsApp</span>
            </TooltipContent>
          </Tooltip>
        </motion.div>
      )}
    </AnimatePresence>
  );
}