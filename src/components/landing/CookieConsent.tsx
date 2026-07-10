'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, Shield, Settings, Check } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { useAppStore } from '@/store/app-store';
import { cn } from '@/lib/utils';

const STORAGE_KEY = 'pena-elit-cookie-consent';

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
}

const DASHBOARD_OR_AUTH_VIEWS = [
  'user-dashboard',
  'admin-dashboard',
  'login',
  'register',
] as const;

export function CookieConsent() {
  const { currentView } = useAppStore();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true,
    analytics: true,
    marketing: false,
  });

  // Check localStorage on mount
  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY);
    if (!consent) {
      // Small delay so the page loads first, then the banner slides up
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  // Don't show on dashboard or auth views
  if (DASHBOARD_OR_AUTH_VIEWS.includes(currentView as any)) {
    return null;
  }

  const savePreferences = (prefs: CookiePreferences) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  };

  const handleAcceptAll = () => {
    savePreferences({ essential: true, analytics: true, marketing: true });
    setDismissed(true);
  };

  const handleSavePreferences = () => {
    savePreferences(preferences);
    setDismissed(true);
  };

  const toggleAnalytics = (checked: boolean) => {
    setPreferences((prev) => ({ ...prev, analytics: checked }));
  };

  const toggleMarketing = (checked: boolean) => {
    setPreferences((prev) => ({ ...prev, marketing: checked }));
  };

  return (
    <AnimatePresence onExitComplete={() => setVisible(false)}>
      {visible && !dismissed && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 60, opacity: 0 }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
            opacity: { duration: 0.3, ease: 'easeOut' },
          }}
          className="fixed bottom-0 left-0 right-0 z-40 p-3 sm:p-4"
        >
          <div className="max-w-2xl mx-auto">
            <div className="bg-white border border-border/60 border-b-0 rounded-t-2xl shadow-lg">
              {/* Main content */}
              <div className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 mx-auto sm:mx-0">
                    <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center">
                      <Cookie className="w-6 h-6 text-teal" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Text */}
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-serif font-bold text-charcoal text-base sm:text-lg">
                      Kami Menggunakan Cookie
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed max-w-lg mx-auto sm:mx-0">
                      Kami menggunakan cookie untuk memberikan pengalaman terbaik.
                      Dengan melanjutkan, Anda menyetujui kebijakan cookie kami.
                    </p>
                  </div>
                </div>

                {/* Buttons */}
                <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2 sm:gap-3">
                  <button
                    onClick={handleAcceptAll}
                    className="inline-flex items-center justify-center gap-2 bg-teal hover:bg-teal-dark text-white font-medium text-sm rounded-lg px-6 py-2.5 transition-colors duration-200 w-full sm:w-auto"
                  >
                    <Check className="w-4 h-4" />
                    Terima Semua
                  </button>
                  <button
                    onClick={() => setShowSettings(!showSettings)}
                    className="inline-flex items-center justify-center gap-1.5 text-sm text-muted-foreground hover:text-charcoal underline underline-offset-4 decoration-muted-foreground/40 hover:decoration-charcoal/60 transition-colors duration-200 py-2.5 w-full sm:w-auto"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    Pengaturan
                  </button>
                </div>
              </div>

              {/* Settings panel */}
              <AnimatePresence>
                {showSettings && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-6 pb-5 pt-1 border-t border-border/50">
                      <div className="pt-4 space-y-4">
                        {/* Cookie Esensial */}
                        <div className="flex items-center justify-between gap-4">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-charcoal">
                              Cookie Esensial
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              Diperlukan agar situs berfungsi dengan baik.
                            </p>
                          </div>
                          <Switch
                            checked={true}
                            disabled={true}
                            className="flex-shrink-0 data-[state=checked]:bg-teal"
                          />
                        </div>

                        {/* Cookie Analitik */}
                        <div className="flex items-center justify-between gap-4">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-charcoal">
                              Cookie Analitik
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              Membantu kami memahami penggunaan situs.
                            </p>
                          </div>
                          <Switch
                            checked={preferences.analytics}
                            onCheckedChange={toggleAnalytics}
                            className="flex-shrink-0 data-[state=checked]:bg-teal"
                          />
                        </div>

                        {/* Cookie Pemasaran */}
                        <div className="flex items-center justify-between gap-4">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-charcoal">
                              Cookie Pemasaran
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              Digunakan untuk menampilkan konten yang relevan.
                            </p>
                          </div>
                          <Switch
                            checked={preferences.marketing}
                            onCheckedChange={toggleMarketing}
                            className="flex-shrink-0 data-[state=checked]:bg-teal"
                          />
                        </div>

                        {/* Save button */}
                        <div className="pt-2 flex justify-end">
                          <button
                            onClick={handleSavePreferences}
                            className="inline-flex items-center justify-center gap-2 bg-teal hover:bg-teal-dark text-white font-medium text-sm rounded-lg px-6 py-2.5 transition-colors duration-200"
                          >
                            <Check className="w-4 h-4" />
                            Simpan Preferensi
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}