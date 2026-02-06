"use client";

import { motion, AnimatePresence } from "framer-motion";
import { DayTheme } from "./dayThemes";

interface DatePopupProps {
  isOpen: boolean;
  onClose: () => void;
  theme: DayTheme;
  isNextDay: boolean;
}

export default function DatePopup({ isOpen, onClose, theme, isNextDay }: DatePopupProps) {

  const getOrdinal = (n: number) => {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  const formatDateShort = (date: Date) => {
    const day = date.getDate();
    const month = date.toLocaleDateString("en-US", { month: "long" });
    return `${month} ${getOrdinal(day)}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          
          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed left-1/2 top-1/2 z-50 w-[90%] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-gradient-to-br from-red-50 to-red-100 p-8 shadow-2xl ring-2 ring-red-200"
          >
            <div className="flex flex-col items-center gap-6">
              {/* Animated emoji */}
              <div className="flex h-40 w-full items-center justify-center rounded-xl bg-gradient-to-br from-red-100 to-red-200">
                <motion.div
                  animate={{ 
                    rotate: [0, -15, 15, -15, 15, 0],
                    scale: [1, 1.2, 1, 1.2, 1],
                    y: [0, -10, 0]
                  }}
                  transition={{ 
                    duration: 0.6,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                  className="text-7xl"
                >
                  {isNextDay ? "⏰" : "🔒"}
                </motion.div>
              </div>
              
              <div className="text-center space-y-3">
                <h3 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-700">
                  {isNextDay ? "Almost there! Unlocks tomorrow!" : "This is locked! 🔒"}
                </h3>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-3xl">{theme.emoji}</span>
                    <p className="text-xl font-semibold text-red-800">
                      {theme.name}
                    </p>
                  </div>
                  
                  <p className="text-lg text-red-700 font-medium">
                    Wait! This opens on <span className="font-bold text-red-700">{theme.name}</span>, that is on <span className="font-bold text-red-700">{formatDateShort(theme.date)}</span> 💕
                  </p>
                  
                  {theme.description && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="mt-4 rounded-lg bg-white/60 p-4 text-sm text-red-700 leading-relaxed"
                    >
                      {theme.description}
                    </motion.div>
                  )}
                </div>
                
                <p className="mt-4 text-sm text-red-600 font-medium">
                  {isNextDay ? "Just one more day! 💕" : "Patience is a virtue! 💕"}
                </p>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="rounded-full bg-gradient-to-r from-red-500 to-red-600 px-8 py-3 font-semibold text-white shadow-lg transition-all hover:shadow-xl"
              >
                Got it! 💖
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
