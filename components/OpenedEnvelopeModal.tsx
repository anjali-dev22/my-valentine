"use client";

import { motion, AnimatePresence } from "framer-motion";
import { DayTheme } from "./dayThemes";

interface OpenedEnvelopeModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: DayTheme;
}

// Simple deterministic pseudo-random generator based on index
const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

export default function OpenedEnvelopeModal({ isOpen, onClose, theme }: OpenedEnvelopeModalProps) {

  const getDaySpecificMessage = (dayName: string) => {
    const messages: { [key: string]: string[] } = {
      "Rose Day": [
        "Sushant, on this Rose Day, I want to give you a rose that represents my love for you - as beautiful and precious as you are to me. 🌹",
        "Just like a rose blooms with care, our love grows stronger each day. You are the most beautiful flower in my garden of life. 💖"
      ],
      "Propose Day": [
        "Sushant, today on Propose Day, I want to ask you again - will you continue to be my partner in this beautiful journey of life? 💍",
        "Every day with you feels like a proposal accepted, and I'm so grateful you said yes to being mine forever. 💕"
      ],
      "Chocolate Day": [
        "Sushant, you're sweeter than any chocolate in the world! Your love makes every moment of my life delicious and delightful. 🍫",
        "Just like chocolate melts in my mouth, your love melts my heart. Thank you for being the sweetest part of my life. 💖"
      ],
      "Teddy Day": [
        "Sushant, you're my favorite teddy bear - always there to comfort me, make me feel safe, and bring warmth to my heart. 🧸",
        "Like a teddy bear, you're soft, cuddly, and the one I want to hold close forever. You're my comfort and my home. 💕"
      ],
      "Promise Day": [
        "Sushant, on this Promise Day, I promise to love you more with each passing day, to stand by you always, and to make you happy forever. 🤝",
        "I promise to be your partner, your friend, and your biggest supporter. Together, we can face anything life brings our way. 💖"
      ],
      "Hug Day": [
        "Sushant, a hug from you is all I need to feel complete and loved. Your embrace makes everything better instantly. 🤗",
        "On this Hug Day, I want to hug you tight and never let go. Your hugs are my favorite place in the whole world. 💕"
      ],
      "Kiss Day": [
        "Sushant, your kisses are like magic - they make all my worries disappear and fill my heart with pure joy and love. 💋",
        "Every kiss from you is a promise of forever. Thank you for making every moment special with your love. 💖"
      ],
      "Valentine's Day": [
        "Sushant, Happy Valentine's Day, my love! You are my everything - my best friend, my partner, and my forever Valentine. ❤️",
        "Today and every day, I celebrate our love. You've made my life beautiful, and I'm so grateful to have you by my side. 💕"
      ]
    };

    return messages[dayName] || [
      "Sushant, this day holds a special place in my heart because it's another day I get to celebrate our love together. 💖",
      "You are my everything, my best friend, and the love of my life. Thank you for being you! 💕"
    ];
  };

  const dayMessage = getDaySpecificMessage(theme.name);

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
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed left-1/2 top-1/2 z-50 w-[95%] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-gradient-to-br from-red-50 via-red-100 to-red-50 p-8 md:p-10 shadow-2xl ring-2 ring-red-200 overflow-hidden"
          >
            {/* Animated rose/GIF area */}
            <div className="flex h-40 md:h-48 w-full items-center justify-center rounded-2xl bg-gradient-to-br from-red-100 to-red-200 mb-4 relative overflow-hidden">
              {/* Floating rose petals */}
              {[...Array(8)].map((_, i) => {
                const base = seededRandom(i + 1);
                const base2 = seededRandom(i + 101);
                return (
                  <motion.div
                    key={i}
                    initial={{ 
                      opacity: 0,
                      y: 20,
                      x: base * 100 - 50,
                      rotate: 0
                    }}
                    animate={{ 
                      opacity: [0, 1, 0],
                      y: -100,
                      x: base2 * 200 - 100,
                      rotate: 360
                    }}
                    transition={{ 
                      duration: 3,
                      delay: i * 0.3,
                      repeat: Infinity,
                      repeatDelay: 2
                    }}
                    className="absolute text-2xl"
                  >
                    🌹
                  </motion.div>
                );
              })}
              
              {/* Main emoji/GIF */}
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="text-7xl md:text-8xl relative z-10"
              >
                {theme.emoji === "🌸" ? "🌹" : theme.emoji}
              </motion.div>
            </div>
            
            <div className="text-center space-y-4">
              {/* Big Message */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-red-100 to-red-200 rounded-xl p-4 md:p-6 border-2 border-red-300 shadow-lg"
              >
                <p className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-700 to-red-800 mb-3">
                  💕 A Special Message For You 💕
                </p>
                <div className="text-sm md:text-base text-red-600 font-medium space-y-2">
                  <p>
                    {dayMessage[0]}
                  </p>
                  <p>
                    {dayMessage[1]}
                  </p>
                </div>
              </motion.div>
              
              {/* Close button */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="mt-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 px-6 py-2.5 text-base font-semibold text-white shadow-lg transition-all hover:shadow-xl"
              >
                Close 💕
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
