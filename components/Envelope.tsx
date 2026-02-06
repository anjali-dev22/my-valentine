"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import DatePopup from "./DatePopup";
import OpenedEnvelopeModal from "./OpenedEnvelopeModal";
import { DayTheme, getNextOpenableDay } from "./dayThemes";

interface EnvelopeProps {
  day: number;
  date: Date;
  theme: DayTheme;
}

export default function Envelope({ day, date, theme }: EnvelopeProps) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [isOpenedModalOpen, setIsOpenedModalOpen] = useState(false);
  
  // PREVIEW MODE: Set to true to unlock all envelopes for design preview
  const PREVIEW_MODE = false;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const envelopeDate = new Date(date);
  envelopeDate.setHours(0, 0, 0, 0);
  
  const canOpen = PREVIEW_MODE ? true : envelopeDate <= today;
  const nextOpenableDay = getNextOpenableDay(today);
  const isNextDay = nextOpenableDay === day;
  
  const handleClick = () => {
    if (!canOpen) {
      setIsPopupOpen(true);
    } else {
      setIsOpened(true);
      setIsOpenedModalOpen(true);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: day * 0.05 }}
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className={`relative cursor-pointer rounded-xl p-6 min-h-[180px] md:min-h-[200px] shadow-lg transition-all ${
          canOpen && !isOpened
            ? "bg-gradient-to-br from-red-200 to-red-300 hover:shadow-xl ring-2 ring-red-300"
            : isOpened
            ? "bg-gradient-to-br from-red-100 to-red-200 opacity-90 ring-2 ring-red-200"
            : "bg-gradient-to-br from-red-300 to-red-400 hover:shadow-xl ring-2 ring-red-400"
        }`}
      >
        {/* Envelope flap */}
        {!isOpened && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-red-400/90 to-red-500/90 p-4"
            initial={false}
            animate={{ rotateY: canOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center">
              {!canOpen && (
                <div className="absolute top-3 right-3 text-2xl opacity-90">🔒</div>
              )}
              <div className="mb-2 text-4xl md:text-5xl">{theme.emoji}</div>
              <div className="text-sm md:text-base font-bold text-white drop-shadow-lg">
                {theme.name}
              </div>
              <div className="text-xs md:text-sm text-white/90 mt-2">
                {date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </div>
            </div>
          </motion.div>
        )}
        
        {/* Opened envelope content */}
        {isOpened && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center h-full text-center p-2"
          >
            <div className="mb-3 text-3xl md:text-4xl">{theme.emoji}</div>
            <div className="mb-2 text-sm md:text-base font-bold text-red-800">
              {theme.name}
            </div>
            <div className="text-xs md:text-sm text-red-700 italic leading-relaxed px-2">
              {theme.quote}
            </div>
            <div className="mt-3 text-[10px] md:text-xs text-red-600 font-medium">
              ✨ Opened! ✨
            </div>
          </motion.div>
        )}
      </motion.div>
      
      <DatePopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        theme={theme}
        isNextDay={isNextDay}
      />
      
      <OpenedEnvelopeModal
        isOpen={isOpenedModalOpen}
        onClose={() => setIsOpenedModalOpen(false)}
        theme={theme}
      />
    </>
  );
}
