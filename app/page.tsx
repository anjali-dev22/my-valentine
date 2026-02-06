"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import EnvelopeGrid from "@/components/EnvelopeGrid";
import ValentineQuestion from "@/components/ValentineQuestion";
import IntroScreen from "@/components/IntroScreen";
import ValentineGames from "@/components/ValentineGames";

export default function Home() {
  const [showContent, setShowContent] = useState(false);
  const [showSurprises, setShowSurprises] = useState(false);
  const [showGames, setShowGames] = useState(false);

  return (
    <>
      {!showContent && <IntroScreen onStart={() => setShowContent(true)} />}
      
      {showContent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative min-h-screen overflow-hidden bg-gradient-to-br from-red-50 via-white to-red-50"
        >
          {/* Decorative background elements */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-red-200/20 blur-3xl -translate-y-1/2" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-red-300/15 blur-3xl translate-y-1/2" />
            <div className="absolute top-1/2 right-0 w-64 h-64 rounded-full bg-red-100/30 blur-3xl translate-x-1/2" />
            <div className="absolute bottom-1/3 left-0 w-64 h-64 rounded-full bg-red-200/20 blur-3xl -translate-x-1/2" />
          </div>
          <main className="relative z-10 container mx-auto px-4 py-12">
            {/* Main Question Section */}
            <div className="mb-16">
              <ValentineQuestion onShowSurprises={() => setShowSurprises(true)} />
            </div>

            {/* Envelope Grid - Only show after clicking "See more surprises" */}
            {showSurprises && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mb-16"
                >
                  <EnvelopeGrid />
                </motion.div>

                {/* Games Section */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  {!showGames && (
                    <div className="text-center mb-8">
                      <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowGames(true)}
                        className="rounded-full bg-gradient-to-r from-red-500 via-red-600 to-red-500 px-8 md:px-12 py-4 md:py-5 text-xl md:text-2xl font-bold text-white shadow-xl transition-all hover:shadow-2xl"
                      >
                        🎮 Want to Play Some Games? 💕
                      </motion.button>
                    </div>
                  )}
                  
                  {showGames && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <ValentineGames />
                    </motion.div>
                  )}
                </motion.div>
              </>
            )}
          </main>
        </motion.div>
      )}
    </>
  );
}
