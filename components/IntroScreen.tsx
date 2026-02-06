"use client";

import { motion } from "framer-motion";
import { useState, useMemo } from "react";

interface IntroScreenProps {
  onStart: () => void;
}

// Generate deterministic random values based on index to avoid hydration issues
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export default function IntroScreen({ onStart }: IntroScreenProps) {
  const [isLoading, setIsLoading] = useState(false);

  // Generate emoji positions deterministically based on index
  const emojiData = useMemo(() => {
    const emojis = ['💖', '💕', '💗', '💓', '💝', '🌹', '🌸', '💐', '🌺', '🌷', '💌', '💋', '❤️', '🧡', '💛', '💚', '💙', '💜', '🤍', '🖤'];
    return Array.from({ length: 30 }, (_, i) => {
      const seed = i * 123.456; // Deterministic seed based on index
      return {
        emoji: emojis[Math.floor(seededRandom(seed) * emojis.length)],
        x: seededRandom(seed + 1) * 100,
        y: seededRandom(seed + 2) * 100,
        duration: 4 + seededRandom(seed + 3) * 2,
        delay: seededRandom(seed + 4) * 2,
        repeatDelay: seededRandom(seed + 5) * 2,
      };
    });
  }, []);

  const handleClick = () => {
    setIsLoading(true);
    setTimeout(() => {
      onStart();
    }, 6000); // 6 seconds loader
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-red-50 via-white to-red-50 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-80 h-80 rounded-full bg-red-200/25 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full bg-red-300/20 blur-3xl" />
        </div>
        <div className="relative z-10 text-center space-y-8">
          {/* Animated hearts */}
          <div className="flex justify-center gap-4 mb-8">
            {['💖', '💕', '💗', '💓', '💝'].map((heart, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ 
                  scale: [0, 1.2, 1],
                  rotate: [0, 180, 360],
                  y: [0, -20, 0]
                }}
                transition={{ 
                  duration: 1.5,
                  delay: i * 0.2,
                  repeat: Infinity,
                  repeatDelay: 0.5
                }}
                className="text-5xl"
              >
                {heart}
              </motion.div>
            ))}
          </div>

          {/* Loading text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <motion.h2
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-700 leading-normal max-w-5xl mx-auto"
            >
           Oh honey, please hold on a little longer. Every moment of waiting is turning into a beautiful surprise made just for you. ❤️
            </motion.h2>
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-xl text-red-700"
            >
              Just a moment, my love! 💕
            </motion.p>
          </motion.div>

          {/* Loading dots */}
          <div className="flex justify-center gap-2 mt-8">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ 
                  duration: 1,
                  delay: i * 0.2,
                  repeat: Infinity
                }}
                className="w-4 h-4 rounded-full bg-red-500"
              />
            ))}
          </div>

          {/* Floating hearts background */}
          {[...Array(15)].map((_, i) => {
            const seed = i * 789.123;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 100 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  y: -100,
                  x: (seededRandom(seed) * 400 - 200)
                }}
                transition={{ 
                  duration: 3,
                  delay: i * 0.2,
                  repeat: Infinity,
                  repeatDelay: 1
                }}
                className="absolute text-2xl"
                style={{ 
                  left: `${seededRandom(seed + 1) * 100}%`,
                  top: `${seededRandom(seed + 2) * 100}%`
                }}
              >
                💕
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-red-50 via-white to-red-50 p-8 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-red-200/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-red-300/15 blur-3xl" />
      </div>
      {/* Main Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center mb-8"
      >
        <motion.h1
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-700 to-red-600 mb-4"
        >
          My Valentine 💖
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-2xl md:text-3xl text-red-700 font-medium"
        >
          A special surprise awaits you...
        </motion.p>
      </motion.div>

      {/* Lots of emojis floating around */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {emojiData.map((data, i) => {
          const newX = seededRandom(i * 123.456 + 10) * 100;
          const newY = seededRandom(i * 123.456 + 20) * 100;
          
          return (
            <motion.div
              key={i}
              initial={{ 
                opacity: 0,
                scale: 0,
                x: `${data.x}%`,
                y: `${data.y}%`,
              }}
              animate={{ 
                opacity: [0, 0.8, 0],
                scale: [0, 1.2, 0],
                x: [`${data.x}%`, `${newX}%`, `${data.x}%`],
                y: [`${data.y}%`, `${newY}%`, `${data.y}%`],
                rotate: [0, 360]
              }}
              transition={{ 
                duration: data.duration,
                delay: data.delay,
                repeat: Infinity,
                repeatDelay: data.repeatDelay,
                ease: "easeInOut"
              }}
              className="absolute text-3xl md:text-4xl"
              style={{
                transform: 'translate(-50%, -50%)',
              }}
            >
              {data.emoji}
            </motion.div>
          );
        })}
      </div>

      {/* Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.1, boxShadow: "0 20px 40px rgba(220, 38, 38, 0.4)" }}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className="relative z-10 rounded-full bg-gradient-to-r from-red-500 via-red-600 to-red-500 px-12 md:px-16 py-5 md:py-6 text-2xl md:text-3xl font-bold text-white shadow-2xl transition-all hover:shadow-3xl overflow-hidden group"
      >
        <span className="relative z-10 flex items-center gap-3">
          Want to see surprise? 💕
        </span>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-700 to-red-600"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.5 }}
        />
      </motion.button>

      {/* Decorative hearts at bottom */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 flex gap-3 text-3xl"
      >
        {['💖', '💕', '💗', '💓', '💝'].map((heart, i) => (
          <motion.span
            key={i}
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 15, -15, 0]
            }}
            transition={{ 
              duration: 2,
              delay: i * 0.2,
              repeat: Infinity
            }}
          >
            {heart}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
