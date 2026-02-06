"use client";

import { motion } from "framer-motion";
import Envelope from "./Envelope";
import { dayThemes } from "./dayThemes";

export default function EnvelopeGrid() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12">
      {/* Creative Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-4 text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-red-500"
        >
          💕 14 Days of Love 💕
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-lg md:text-xl text-red-700 font-medium"
        >
          A journey of love, one day at a time...
        </motion.p>
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "100%" }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mx-auto mt-4 h-1 w-32 rounded-full bg-gradient-to-r from-red-400 via-red-500 to-red-400"
        />
      </motion.div>

      {/* Envelope Grid */}
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {dayThemes.map((theme) => (
          <Envelope
            key={theme.day}
            day={theme.day}
            date={theme.date}
            theme={theme}
          />
        ))}
      </div>

      {/* Decorative hearts */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-12 flex justify-center gap-4 text-2xl"
      >
        <motion.span
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0 }}
        >
          💖
        </motion.span>
        <motion.span
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
        >
          💕
        </motion.span>
        <motion.span
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
        >
          💗
        </motion.span>
        <motion.span
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
        >
          💓
        </motion.span>
        <motion.span
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}
        >
          💖
        </motion.span>
      </motion.div>
    </div>
  );
}
