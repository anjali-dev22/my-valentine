"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface ValentineQuestionProps {
  onShowSurprises?: () => void;
}

export default function ValentineQuestion({ onShowSurprises }: ValentineQuestionProps) {
  const [yesClicked, setYesClicked] = useState(false);
  const [showSurprisesButton, setShowSurprisesButton] = useState(false);
  const [showStruggleModal, setShowStruggleModal] = useState(false);
  const struggleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasStartedStrugglingRef = useRef(false);
  const modalDismissedPermanentlyRef = useRef(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const yesButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonsContainerRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 400, damping: 25 });
  const springY = useSpring(y, { stiffness: 400, damping: 25 });

  // Deterministic pseudo-random helper to avoid Math.random in render
  const seededRandom = (seed: number) => {
    const v = Math.sin(seed) * 10000;
    return v - Math.floor(v);
  };

  const getRandomPosition = () => {
    if (!buttonsContainerRef.current || !noButtonRef.current || !yesButtonRef.current) {
      return { x: 220, y: 0 };
    }
    
    // Get current position
    const currentX = x.get();
    const currentY = y.get();
    
    const button = noButtonRef.current;
    const container = buttonsContainerRef.current;
    
    // Get container dimensions
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;
    const buttonWidth = button.offsetWidth;
    const buttonHeight = button.offsetHeight;
    
    // Calculate available space (ensure valid range for top, right, bottom, left movement)
    const padding = 10;
    const minX = padding;
    const minY = padding;
    const maxX = Math.max(minX + 50, containerWidth - buttonWidth - padding);
    const maxY = Math.max(minY + 50, containerHeight - buttonHeight - padding);
    
    if (maxX <= minX || maxY <= minY) return { x: currentX, y: currentY };
    
    // Generate multiple random positions and pick the one furthest from current
    let bestX = minX + Math.random() * (maxX - minX);
    let bestY = minY + Math.random() * (maxY - minY);
    let maxDistance = 0;
    
    // Try 5 random positions and pick the one that's furthest away
    for (let i = 0; i < 5; i++) {
      const randomX = minX + Math.random() * (maxX - minX);
      const randomY = minY + Math.random() * (maxY - minY);
      const distance = Math.sqrt(Math.pow(randomX - currentX, 2) + Math.pow(randomY - currentY, 2));
      
      if (distance > maxDistance) {
        maxDistance = distance;
        bestX = randomX;
        bestY = randomY;
      }
    }
    
    // Ensure minimum distance of 60px
    if (maxDistance < 60) {
      // Pick a random direction and move far in that direction
      const angle = Math.random() * Math.PI * 2; // Random angle in radians
      const distance = 80 + Math.random() * 40; // 80-120px away
      const newX = currentX + Math.cos(angle) * distance;
      const newY = currentY + Math.sin(angle) * distance;
      
      // Clamp to bounds
      return {
        x: Math.max(minX, Math.min(maxX, newX)),
        y: Math.max(minY, Math.min(maxY, newY))
      };
    }
    
    return { x: bestX, y: bestY };
  };

  useEffect(() => {
    // Set initial position next to Yes button (aligned to its right)
    const setInitialPosition = () => {
      if (buttonsContainerRef.current && yesButtonRef.current && noButtonRef.current) {
       
        const yesButton = yesButtonRef.current;
        const gap = 24; // gap-6 = 24px
        
        // Position No button to the right of Yes button
        const initialX = yesButton.offsetLeft + yesButton.offsetWidth + gap;
        const initialY = yesButton.offsetTop;
        
        x.set(initialX);
        y.set(initialY);
      }
    };
    
    // Set position after a short delay to ensure DOM is ready
    const timer = setTimeout(setInitialPosition, 200);
    
    // Also set on window resize
    window.addEventListener('resize', setInitialPosition);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', setInitialPosition);
    };
  }, [x, y]);

  const handleNoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Start struggle timer on first interaction (show modal after 2.5 sec)
    if (!hasStartedStrugglingRef.current && !modalDismissedPermanentlyRef.current) {
      hasStartedStrugglingRef.current = true;
      struggleTimerRef.current = setTimeout(() => {
        if (!modalDismissedPermanentlyRef.current) {
          setShowStruggleModal(true);
        }
      }, 2500);
    }
    
    const pos = getRandomPosition();
    x.set(pos.x);
    y.set(pos.y);
  };

  // Clear struggle timer when component unmounts or Yes is clicked
  useEffect(() => {
    return () => {
      if (struggleTimerRef.current) {
        clearTimeout(struggleTimerRef.current);
      }
    };
  }, []);

  const handleYesClick = () => {
    modalDismissedPermanentlyRef.current = true;
    if (struggleTimerRef.current) {
      clearTimeout(struggleTimerRef.current);
      struggleTimerRef.current = null;
    }
    setShowStruggleModal(false);
    setYesClicked(true);
    
    // Heart confetti explosion - multiple bursts
    const duration = 5000;
    const animationEnd = Date.now() + duration;
    const defaults = { 
      startVelocity: 30, 
      spread: 360, 
      ticks: 60, 
      zIndex: 9999,
      gravity: 0.8,
      decay: 0.94
    };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    // Initial big burst
    confetti({
      ...defaults,
      particleCount: 100,
      origin: { x: 0.5, y: 0.5 },
      colors: ['#DC2626', '#B91C1C', '#EF4444', '#F87171', '#FCA5A5', '#DC2626', '#B91C1C'],
      scalar: 1.2,
    });

    confetti({
      ...defaults,
      particleCount: 100,
      origin: { x: 0.5, y: 0.5 },
      colors: ['#DC2626', '#B91C1C', '#EF4444', '#F87171', '#FCA5A5', '#DC2626', '#B91C1C'],
      scalar: 1.2,
      angle: 60,
    });

    confetti({
      ...defaults,
      particleCount: 100,
      origin: { x: 0.5, y: 0.5 },
      colors: ['#DC2626', '#B91C1C', '#EF4444', '#F87171', '#FCA5A5', '#DC2626', '#B91C1C'],
      scalar: 1.2,
      angle: 120,
    });

    // Continuous bursts
    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 },
        colors: ['#DC2626', '#B91C1C', '#EF4444', '#F87171', '#FCA5A5'],
      });

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 },
        colors: ['#DC2626', '#B91C1C', '#EF4444', '#F87171', '#FCA5A5'],
      });
    }, 250);
  };

  if (yesClicked) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative flex min-h-[560px] max-w-6xl mx-auto flex-col items-center justify-center gap-6 rounded-[2rem] p-12 text-center overflow-hidden
          bg-gradient-to-br from-red-50 via-white to-red-50 
          shadow-[0_0_0_1px_rgba(220,38,38,0.1),0_25px_50px_-12px_rgba(0,0,0,0.15),0_0_100px_-20px_rgba(220,38,38,0.2)]
          ring-1 ring-red-100/50"
      >
        {/* Soft gradient orbs in background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-red-200/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-red-300/20 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-red-100/40 blur-3xl" />
        </div>

        {/* Multi-layer floating hearts - varied sizes and speeds */}
        {[...Array(12)].map((_, i) => {
          const offset = seededRandom(i + 1) * 40 - 20;
          return (
            <motion.div
              key={`float-${i}`}
              initial={{ opacity: 0, y: 120 }}
              animate={{ 
                opacity: [0, 0.8, 0],
                y: -150,
                x: (i % 3 - 1) * 80 + offset
              }}
              transition={{ 
                duration: 4 + (i % 3),
                delay: i * 0.25,
                repeat: Infinity,
                repeatDelay: 1.5
              }}
              className={`absolute pointer-events-none ${['text-xl', 'text-2xl', 'text-3xl'][i % 3]}`}
              style={{ left: `${15 + (i * 7) % 70}%` }}
            >
              {['💖', '💕', '💗', '💓', '💝', '❤️'][i % 6]}
            </motion.div>
          );
        })}

        {/* Sparkle accents */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
            transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
            className="absolute w-2 h-2 rounded-full bg-red-400/60"
            style={{
              top: `${20 + (i * 15) % 60}%`,
              left: `${10 + (i * 18) % 80}%`
            }}
          />
        ))}
        
        {/* Main heart - prominent and bouncy */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ 
            scale: [0, 1.2, 1],
            rotate: [-180, 10, -10, 0]
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.15, 1],
              rotate: [0, 8, -8, 0]
            }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            className="text-8xl md:text-9xl drop-shadow-lg"
          >
            💕
          </motion.div>
        </motion.div>
        
        {/* Celebration title with shimmer */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="relative z-10"
        >
          <h2
            className="text-5xl md:text-6xl font-bold bg-clip-text bg-gradient-to-r from-red-600 via-red-500 to-red-700 text-transparent"
          >
            Yay, Sushant! 🎉
          </h2>
        </motion.div>
        
        {/* Message in elegant card */}
        <motion.div
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="relative z-10 space-y-4 max-w-xl"
        >
          <p className="text-xl md:text-2xl font-medium text-red-600 italic">
            I know you&apos;re always mine & you&apos;ll always be my Valentine, forever! 💕
          </p>
          <p className="text-2xl md:text-3xl font-semibold text-red-700 drop-shadow-sm">
            You&apos;ve made my heart skip a beat! 💓
          </p>
          <div className="relative rounded-2xl bg-white/70 backdrop-blur-sm p-6 border border-red-100/80 shadow-inner">
            <p className="text-lg md:text-xl text-red-600/90 italic leading-relaxed">
              Being your wife is the greatest gift, and being your Valentine is my favorite role.
            </p>
          </div>
          <p className="text-xl md:text-2xl font-bold bg-clip-text bg-gradient-to-r from-red-600 to-red-700 text-transparent mt-6">
            Happy Valentine&apos;s Day, my love! 💖
          </p>
        </motion.div>
        
        {/* See More Surprises Button - enhanced */}
        {!showSurprisesButton && (
          <motion.button
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            whileHover={{ scale: 1.08, boxShadow: "0 25px 50px -12px rgba(220, 38, 38, 0.35)" }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setShowSurprisesButton(true);
              if (onShowSurprises) {
                onShowSurprises();
              }
            }}
            className="relative z-10 mt-4 rounded-full bg-gradient-to-r from-red-500 via-red-600 to-red-500 px-10 md:px-14 py-4 md:py-5 text-lg md:text-xl font-bold text-white 
              shadow-[0_4px_14px_0_rgba(220,38,38,0.4)] transition-all hover:shadow-[0_6px_20px_rgba(220,38,38,0.5)] overflow-hidden group"
          >
            <span className="relative z-10 flex items-center gap-2">
              See more surprises 💕
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-700 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </motion.button>
        )}
        
        {/* Decorative hearts - enhanced animation */}
        <div className="flex gap-5 mt-2 relative z-10">
          {['💖', '💕', '💗', '💓', '💝'].map((heart, i) => (
            <motion.span
              key={heart + i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              className="text-3xl md:text-4xl drop-shadow-sm"
              whileHover={{ scale: 1.3, rotate: 15 }}
            >
              <motion.span
                animate={{ 
                  y: [0, -12, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 2.5,
                  delay: i * 0.15,
                  repeat: Infinity
                }}
                className="inline-block"
              >
                {heart}
              </motion.span>
            </motion.span>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-[500px] max-w-6xl mx-auto flex-col items-center justify-center gap-8 rounded-[2rem] bg-gradient-to-br from-red-50 via-white to-red-50 p-8 md:p-12 text-center overflow-hidden
        shadow-[0_0_0_1px_rgba(220,38,38,0.08),0_20px_45px_-15px_rgba(0,0,0,0.1),0_0_80px_-15px_rgba(220,38,38,0.15)]
        ring-1 ring-red-100/40"
    >
      {/* Animated background hearts */}
      {[...Array(12)].map((_, i) => {
        const randX = seededRandom(i + 200) * 400 - 200;
        const randY = seededRandom(i + 400) * 400 - 200;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 0.3, 0],
              scale: [0.5, 1, 0.5],
              x: randX,
              y: randY
            }}
            transition={{ 
              duration: 4,
              delay: i * 0.3,
              repeat: Infinity,
              repeatDelay: 1
            }}
            className="absolute text-3xl pointer-events-none"
          >
            💕
          </motion.div>
        );
      })}
      
      {/* Main content */}
      <div className="relative z-10 space-y-6">
        {/* Personalized greeting */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-2"
        >
          <motion.p
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-2xl md:text-3xl font-semibold text-red-700"
          >
            Hey there, Sushant! 👋
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-red-600 italic"
          >
            My amazing husband, my best friend, my everything... 💕
          </motion.p>
        </motion.div>

        {/* Main question with decorative elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="relative"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -left-8 md:-left-12 top-1/2 -translate-y-1/2 text-4xl md:text-5xl"
          >
            💌
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-700 to-red-600 px-8"
          >
            Will you be my Valentine?
          </motion.h2>
          <motion.div
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            className="absolute -right-8 md:-right-12 top-1/2 -translate-y-1/2 text-4xl md:text-5xl"
          >
            💌
          </motion.div>
        </motion.div>

        {/* Cute message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-red-200 shadow-lg"
        >
          <p className="text-base md:text-lg text-red-800 leading-relaxed">
            <span className="font-semibold text-red-700">Sushant</span>, every day with you feels like Valentine&apos;s Day, 
            but today I want to make it extra special! 💖
          </p>
          <p className="text-sm md:text-base text-red-700 mt-3 italic">
            You are my sunshine, my happiness, and my forever love. ✨
          </p>
        </motion.div>
        
        {/* Buttons */}
        <div 
          ref={buttonsContainerRef}
          className="relative flex flex-col sm:flex-row gap-6 items-center justify-center pt-4 min-h-[320px] w-full max-w-2xl"
        >
          <motion.button
            ref={yesButtonRef}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
            whileHover={{ scale: 1.1, boxShadow: "0 20px 40px rgba(220, 38, 38, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={handleYesClick}
            className="relative rounded-full bg-gradient-to-r from-red-500 via-red-600 to-red-500 px-10 md:px-14 py-4 md:py-5 text-xl md:text-2xl font-bold text-white shadow-xl transition-all hover:shadow-2xl z-20 overflow-hidden group"
          >
            <span className="relative z-10 flex items-center gap-2">
              Yes! 💕
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-700 to-red-600"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.5 }}
            />
          </motion.button>
          
          <motion.button
            ref={noButtonRef}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4 }}
            style={{
              x: springX,
              y: springY,
              left: 0,
              top: 0,
            }}
            onMouseEnter={handleNoClick}
            onClick={handleNoClick}
            className="absolute rounded-full bg-gradient-to-r from-gray-400 to-gray-500 px-10 md:px-14 py-4 md:py-5 text-xl md:text-2xl font-bold text-white shadow-lg transition-all hover:shadow-xl z-30"
          >
            No
          </motion.button>
        </div>

        {/* Struggle modal - appears after 2-3 sec of trying to click No */}
        <AnimatePresence>
          {showStruggleModal && (
            <motion.div
              key="struggle-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowStruggleModal(false);
                if (struggleTimerRef.current) {
                  clearTimeout(struggleTimerRef.current);
                  struggleTimerRef.current = null;
                }
                struggleTimerRef.current = setTimeout(() => {
                  if (!modalDismissedPermanentlyRef.current) {
                    setShowStruggleModal(true);
                  }
                }, 2000);
              }}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl bg-gradient-to-br from-red-50 to-red-100 p-8 shadow-2xl ring-2 ring-red-200"
              >
                <div className="text-center space-y-4">
                  <div className="text-5xl mb-2">😉💕</div>
                  <h3 className="text-2xl font-bold text-red-700">
                    Hahahaha... I know you want to say Yes!
                  </h3>
                  <p className="text-red-600">
                    My heart already knows your answer — the No button is shy, but you&apos;re a Yes! 💖
                  </p>
                  <div className="flex gap-3 justify-center pt-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setShowStruggleModal(false);
                        if (struggleTimerRef.current) {
                          clearTimeout(struggleTimerRef.current);
                          struggleTimerRef.current = null;
                        }
                        struggleTimerRef.current = setTimeout(() => {
                          if (!modalDismissedPermanentlyRef.current) {
                            setShowStruggleModal(true);
                          }
                        }, 2000);
                      }}
                      className="rounded-full bg-red-300 px-6 py-2 text-white font-semibold"
                    >
                      Keep trying
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleYesClick}
                      className="rounded-full bg-gradient-to-r from-red-500 to-red-600 px-6 py-2 text-white font-semibold"
                    >
                      Yes! 💕
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
