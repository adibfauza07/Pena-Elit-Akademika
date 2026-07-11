'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { MessageCircle, X, Send, Sparkles, ArrowRight, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '@/store/app-store';
import { Button } from '@/components/ui/button';
import type { AppView } from '@/types';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  actions?: { label: string; view: AppView }[];
}

const QUICK_REPLIES = [
  'Cara pesan templat?',
  'Info paket harga',
  'Konsultasi gratis',
  'Generator judul AI',
];

function getResponse(message: string): { text: string; actions?: { label: string; view: AppView }[] } {
  const lower = message.toLowerCase();

  if (lower.includes('templat') || lower.includes('pesan') || lower.includes('order')) {
    return {
      text: 'Untuk memesan templat skripsi, Anda bisa:\n\n1. Kunjungi halaman Templat kami\n2. Pilih templat sesuai jurusan\n3. Tambahkan ke keranjang dan lakukan pembayaran\n\nSemua templat sudah disesuaikan dengan format universitas ternama di Indonesia dan dilengkapi panduan penggunaan lengkap.',
      actions: [{ label: 'Lihat Templat', view: 'templates' }],
    };
  }

  if (lower.includes('harga') || lower.includes('paket') || lower.includes('biaya')) {
    return {
      text: 'Kami menyediakan 3 paket harga:\n\n• **Starter** — Rp 149.000 (3 templat + panduan dasar)\n• **Premium** — Rp 349.000 (8 templat + konsultasi 2x + AI generator)\n• **Platinum** — Rp 599.000 (Semua akses + konsultasi tak terbatas + prioritas)\n\nSemua paket sudah termasuk garansi revisi dan dukungan 24/7!',
      actions: [{ label: 'Lihat Paket Harga', view: 'pricing' }],
    };
  }

  if (lower.includes('konsultasi') || lower.includes('bimbingan')) {
    return {
      text: 'Layanan konsultasi kami mencakup:\n\n• Bimbingan metodologi penelitian\n• Review proposal dan bab-bab skripsi\n• Konsultasi statistik dan analisis data\n• Panduan format dan citation\n\nTim kami terdiri dari 50+ konsultan bersertifikasi dari berbagai universitas ternama.',
      actions: [{ label: 'Booking Konsultasi', view: 'consultation' }],
    };
  }

  if (lower.includes('ai') || lower.includes('judul') || lower.includes('generator')) {
    return {
      text: 'Generator Judul AI kami dapat membantu Anda:\n\n• Membuat 10+ judul skripsi yang relevan\n• Berdasarkan jurusan dan topik minat Anda\n• Sudah dicek orisinalitasnya\n• Dilengkapi dengan deskripsi singkat tiap judul\n\nCoba sekarang — gratis untuk pengguna terdaftar!',
      actions: [{ label: 'Coba Generator AI', view: 'ai-generator' }],
    };
  }

  return {
    text: 'Halo! 👋 Terima kasih telah menghubungi Pena Elit Akademika.\n\nKami siap membantu perjalanan akademik Anda. Untuk bantuan lebih personal, silakan hubungi kami melalui halaman kontak atau WhatsApp.',
    actions: [{ label: 'Hubungi Kami', view: 'contact' }],
  };
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 px-4">
      <div className="bg-cream border-l-[3px] border-l-teal rounded-xl rounded-bl-sm px-4 py-3 shadow-sm">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-teal/50 animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 rounded-full bg-teal/50 animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 rounded-full bg-teal/50 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}

export function ChatWidget() {
  const { currentView, setView } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isHidden =
    currentView === 'user-dashboard' ||
    currentView === 'admin-dashboard' ||
    currentView === 'login' ||
    currentView === 'register';

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 400);
    }
  }, [isOpen]);

  const sendMessage = useCallback(
    (text: string) => {
      if (!text.trim()) return;

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: text.trim(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      setIsTyping(true);

      const delay = 1000 + Math.random() * 1000;
      setTimeout(() => {
        const response = getResponse(text);
        const botMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          text: response.text,
          actions: response.actions,
        };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
      }, delay);
    },
    []
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleAction = (view: AppView) => {
    setIsOpen(false);
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickReply = (reply: string) => {
    sendMessage(reply);
  };

  if (isHidden) return null;

  const hasMessages = messages.length > 0;

  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="w-[calc(100vw-2rem)] sm:w-[380px] h-[500px] max-h-[70vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl shadow-black/15"
            style={{
              background: 'rgba(250, 247, 242, 0.82)',
              backdropFilter: 'blur(20px) saturate(1.6)',
              WebkitBackdropFilter: 'blur(20px) saturate(1.6)',
              border: '1px solid rgba(13, 148, 136, 0.12)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-teal/10" style={{ background: 'rgba(13, 148, 136, 0.06)' }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal to-teal-dark flex items-center justify-center shadow-md shadow-teal/20">
                  <Sparkles className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold text-charcoal leading-tight">PENA ELIT</h3>
                  <p className="text-[11px] text-teal font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                    AI Assistant Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-charcoal/40 hover:text-charcoal hover:bg-charcoal/5 transition-all"
                aria-label="Tutup chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3" style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(13,148,136,0.2) transparent' }}>
              {!hasMessages ? (
                <div className="flex flex-col items-center justify-center h-full px-6 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal/10 to-gold/10 flex items-center justify-center mb-4">
                    <MessageCircle className="w-7 h-7 text-teal" />
                  </div>
                  <h4 className="font-serif text-base font-bold text-charcoal mb-1.5">
                    Hai, ada yang bisa dibantu? 😊
                  </h4>
                  <p className="text-xs text-charcoal/50 mb-6 leading-relaxed">
                    Tanyakan apa saja tentang layanan akademik kami
                  </p>

                  {/* Quick Reply Chips */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {QUICK_REPLIES.map((reply) => (
                      <button
                        key={reply}
                        onClick={() => handleQuickReply(reply)}
                        className="text-xs px-3.5 py-2 rounded-full border border-teal/20 text-teal hover:bg-teal hover:text-white transition-all duration-200 shadow-sm hover:shadow-md hover:shadow-teal/15"
                      >
                        {reply}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} px-4`}
                    >
                      <div
                        className={`max-w-[80%] rounded-xl px-4 py-3 shadow-sm text-sm leading-relaxed whitespace-pre-line ${
                          msg.role === 'user'
                            ? 'bg-gradient-to-br from-teal to-teal-dark text-white rounded-br-sm border-r-[3px] border-r-gold'
                            : 'bg-cream text-charcoal rounded-bl-sm border-l-[3px] border-l-teal'
                        }`}
                      >
                        {/* Render text with basic markdown bold support */}
                        {msg.text.split('\n').map((line, i) => (
                          <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
                            {line.split(/(\*\*.*?\*\*)/).map((part, j) => {
                              if (part.startsWith('**') && part.endsWith('**')) {
                                return (
                                  <span key={j} className={msg.role === 'user' ? 'font-bold text-gold' : 'font-bold text-teal'}>
                                    {part.slice(2, -2)}
                                  </span>
                                );
                              }
                              return <span key={j}>{part}</span>;
                            })}
                          </p>
                        ))}

                        {/* Action Buttons */}
                        {msg.actions && msg.actions.length > 0 && (
                          <div className="mt-3 pt-2 border-t border-white/10">
                            {msg.actions.map((action) => (
                              <button
                                key={action.label}
                                onClick={() => handleAction(action.view)}
                                className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                                  msg.role === 'user'
                                    ? 'text-gold hover:text-white'
                                    : 'text-teal hover:text-teal-dark'
                                }`}
                              >
                                {action.label}
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {isTyping && <TypingIndicator />}

                  <div ref={messagesEndRef} />
                </>
              )}
            </div>

            {/* Input Area */}
            <div className="px-4 py-3 border-t border-teal/10" style={{ background: 'rgba(250, 247, 242, 0.5)' }}>
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ketik pesan Anda..."
                  disabled={isTyping}
                  className="flex-1 h-10 px-4 rounded-xl bg-white border border-charcoal/10 text-sm text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-teal/40 focus:ring-2 focus:ring-teal/10 transition-all disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal to-teal-dark text-white flex items-center justify-center shadow-md shadow-teal/20 hover:shadow-lg hover:shadow-teal/30 disabled:opacity-40 disabled:shadow-none transition-all duration-200 hover:scale-[1.05] active:scale-95"
                  aria-label="Kirim pesan"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <p className="text-[10px] text-charcoal/30 mt-1.5 text-center">
                Dipersembahkan oleh Pena Elit Akademika AI
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-[0_8px_30px_rgba(13,148,136,0.35)] transition-shadow duration-300 group"
        style={{ backgroundColor: '#0D9488' }}
        aria-label="Buka chat AI Assistant"
      >
        {/* Gold accent ring animation */}
        <span className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ backgroundColor: '#D4A853' }} />
        <span className="absolute -inset-[3px] rounded-full border-2 border-gold/40 animate-[spin_8s_linear_infinite] border-dashed" style={{ borderTopColor: 'transparent' }} />

        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6 text-white" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="w-6 h-6 text-white fill-white/20" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unread badge when first loading (decorative) */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold rounded-full flex items-center justify-center">
            <span className="text-[8px] font-bold text-white">AI</span>
          </span>
        )}
      </motion.button>
    </div>
  );
}