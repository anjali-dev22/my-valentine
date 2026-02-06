"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type GameType = "heart-match" | "love-quiz" | "word-scramble" | "fortune-wheel" | null;

export default function ValentineGames() {
  const [selectedGame, setSelectedGame] = useState<GameType>(null);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <h2 className="mb-4 text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-700 to-red-600">
          💕 Fun Games for Us 💕
        </h2>
        <p className="text-lg md:text-xl text-red-700 font-medium">
          Let&apos;s play some cute games together, Sushant! 🎮
        </p>
      </motion.div>

      {!selectedGame ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Heart Match Game */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelectedGame("heart-match")}
            className="cursor-pointer rounded-2xl bg-gradient-to-br from-red-100 to-red-200 p-8 border-2 border-red-300 shadow-xl hover:shadow-2xl transition-all"
          >
            <div className="text-center">
              <div className="text-6xl mb-4">💖</div>
              <h3 className="text-2xl font-bold text-red-800 mb-2">Heart Match</h3>
              <p className="text-red-700">Match the hearts and win! A fun memory game for us.</p>
            </div>
          </motion.div>

          {/* Love Quiz Game */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelectedGame("love-quiz")}
            className="cursor-pointer rounded-2xl bg-gradient-to-br from-red-100 to-red-200 p-8 border-2 border-red-300 shadow-xl hover:shadow-2xl transition-all"
          >
            <div className="text-center">
              <div className="text-6xl mb-4">💌</div>
              <h3 className="text-2xl font-bold text-red-800 mb-2">Love Quiz</h3>
              <p className="text-red-700">Answer fun questions about love and relationships!</p>
            </div>
          </motion.div>

          {/* Word Scramble Game */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelectedGame("word-scramble")}
            className="cursor-pointer rounded-2xl bg-gradient-to-br from-red-100 to-red-200 p-8 border-2 border-red-300 shadow-xl hover:shadow-2xl transition-all"
          >
            <div className="text-center">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-2xl font-bold text-red-800 mb-2">Word Scramble</h3>
              <p className="text-red-700">Unscramble romantic words and show your love! 💕</p>
            </div>
          </motion.div>

          {/* Love Fortune Wheel Game */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelectedGame("fortune-wheel")}
            className="cursor-pointer rounded-2xl bg-gradient-to-br from-red-100 to-red-200 p-8 border-2 border-red-300 shadow-xl hover:shadow-2xl transition-all"
          >
            <div className="text-center">
              <div className="text-6xl mb-4">🎡</div>
              <h3 className="text-2xl font-bold text-red-800 mb-2">Love Fortune Wheel</h3>
              <p className="text-red-700">Spin the wheel and discover your romantic fortune! ✨</p>
            </div>
          </motion.div>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          {selectedGame === "heart-match" && (
            <HeartMatchGame onBack={() => setSelectedGame(null)} />
          )}
          {selectedGame === "love-quiz" && (
            <LoveQuizGame onBack={() => setSelectedGame(null)} />
          )}
          {selectedGame === "word-scramble" && (
            <WordScrambleGame onBack={() => setSelectedGame(null)} />
          )}
          {selectedGame === "fortune-wheel" && (
            <LoveFortuneWheelGame onBack={() => setSelectedGame(null)} />
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

// Heart Match Game Component
function HeartMatchGame({ onBack }: { onBack: () => void }) {
  const emojis = ['💖', '💕', '💗', '💓', '💝', '🌹'];
  
  const [cards, setCards] = useState<Array<{ id: number; emoji: string; flipped: boolean; matched: boolean }>>(() => {
    const gameCards = [...emojis, ...emojis]
      .map((emoji, index) => ({ id: index, emoji, flipped: false, matched: false }))
      .sort(() => Math.random() - 0.5);
    return gameCards;
  });
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);

  const handleCardClick = (index: number) => {
    if (cards[index].flipped || cards[index].matched || flippedCards.length === 2) return;

    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, index];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      setMoves(prev => prev + 1);
      
      if (cards[first].emoji === cards[second].emoji) {
        setTimeout(() => {
          setCards(prevCards => {
            const updated = [...prevCards];
            updated[first].matched = true;
            updated[second].matched = true;
            return updated;
          });
          setScore(prev => prev + 1);
          setFlippedCards([]);
        }, 500);
      } else {
        setTimeout(() => {
          setCards(prevCards => {
            const updated = [...prevCards];
            updated[first].flipped = false;
            updated[second].flipped = false;
            return updated;
          });
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const allMatched = cards.length > 0 && cards.every(card => card.matched);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 md:p-8 border-2 border-red-200 shadow-xl"
    >
      <div className="flex justify-between items-center mb-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="rounded-full bg-red-500 px-4 py-2 text-white font-semibold"
        >
          ← Back
        </motion.button>
        <div className="text-center">
          <p className="text-lg font-bold text-red-700">Moves: {moves}</p>
          <p className="text-lg font-bold text-red-700">Score: {score}/6</p>
        </div>
      </div>

      {allMatched ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center py-12"
        >
          <div className="text-8xl mb-4">🎉</div>
          <h3 className="text-3xl font-bold text-red-700 mb-2">Amazing, Sushant!</h3>
          <p className="text-xl text-red-600">You matched all the hearts! 💕</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
          {cards.map((card, index) => (
            <motion.button
              key={card.id}
              whileHover={{ scale: card.flipped || card.matched ? 1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCardClick(index)}
              disabled={card.flipped || card.matched}
              className={`aspect-square rounded-xl text-4xl md:text-5xl flex items-center justify-center transition-all ${
                card.matched
                  ? "bg-green-200 opacity-50"
                  : card.flipped
                  ? "bg-red-200"
                  : "bg-red-300 hover:bg-red-400"
              }`}
            >
              {card.flipped || card.matched ? card.emoji : "💝"}
            </motion.button>
          ))}
        </div>
      )}
    </motion.div>
  );
}

// Love Quiz Game Component
function LoveQuizGame({ onBack }: { onBack: () => void }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      question: "What is the best way to show love?",
      options: ["Gifts", "Time together", "Words of affirmation", "All of the above"],
      correct: 3
    },
    {
      question: "What color represents love?",
      options: ["Blue", "Red", "Green", "Yellow"],
      correct: 1
    },
    {
      question: "What makes a relationship strong?",
      options: ["Trust", "Communication", "Understanding", "All of the above"],
      correct: 3
    },
    {
      question: "What is the symbol of Valentine's Day?",
      options: ["Star", "Heart", "Flower", "Ring"],
      correct: 1
    },
    {
      question: "What do couples celebrate on Valentine's Day?",
      options: ["Friendship", "Love", "Success", "Birthday"],
      correct: 1
    }
  ];

  const handleAnswer = (answerIndex: number) => {
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    if (currentQuestion < questions.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 500);
    } else {
      setTimeout(() => setShowResult(true), 500);
    }
  };

  if (showResult) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-8 md:p-12 border-2 border-red-200 shadow-xl text-center"
      >
        <div className="text-8xl mb-6">💕</div>
        <h3 className="text-3xl md:text-4xl font-bold text-red-700 mb-4">
          Great job, Sushant!
        </h3>
        <p className="text-2xl md:text-3xl text-red-600 mb-2">
          You scored {score} out of {questions.length}!
        </p>
        <p className="text-lg text-red-700 mb-6">
          {score === questions.length 
            ? "Perfect score! You&apos;re a love expert! 💖"
            : score >= questions.length / 2
            ? "Well done! You know a lot about love! 💕"
            : "Keep learning about love! 💗"}
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="rounded-full bg-gradient-to-r from-red-500 to-red-600 px-8 py-3 text-white font-semibold text-lg"
        >
          Play Again
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 md:p-8 border-2 border-red-200 shadow-xl"
    >
      <div className="flex justify-between items-center mb-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="rounded-full bg-red-500 px-4 py-2 text-white font-semibold"
        >
          ← Back
        </motion.button>
        <p className="text-lg font-bold text-red-700">
          Question {currentQuestion + 1} of {questions.length}
        </p>
      </div>

      <div className="text-center mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-red-800 mb-6">
          {questions[currentQuestion].question}
        </h3>
        <div className="space-y-4">
          {questions[currentQuestion].options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswer(index)}
              className="w-full rounded-xl bg-white border-2 border-red-300 p-4 text-lg font-semibold text-red-800 hover:bg-red-100 hover:border-red-400 transition-all"
            >
              {option}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Word Scramble Game Component
function WordScrambleGame({ onBack }: { onBack: () => void }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [hint, setHint] = useState(false);

  const words = [
    { word: "LOVE", scrambled: "EVOL", hint: "The feeling in your heart 💕" },
    { word: "HEART", scrambled: "HETAR", hint: "The symbol of Valentine's Day ❤️" },
    { word: "ROSE", scrambled: "SORE", hint: "A beautiful flower 🌹" },
    { word: "KISS", scrambled: "SIKS", hint: "A sign of affection 💋" },
    { word: "HUG", scrambled: "GUH", hint: "A warm embrace 🤗" },
    { word: "CUPID", scrambled: "DUCIP", hint: "The god of love 💘" }
  ];

  const currentWord = words[currentWordIndex];
  const isCorrect = userInput.toUpperCase() === currentWord.word;

  const handleSubmit = () => {
    if (isCorrect) {
      setScore(score + 1);
      if (currentWordIndex < words.length - 1) {
        setTimeout(() => {
          setCurrentWordIndex(currentWordIndex + 1);
          setUserInput("");
          setHint(false);
        }, 500);
      } else {
        setTimeout(() => setShowResult(true), 500);
      }
    }
  };

  const handleNext = () => {
    if (currentWordIndex < words.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1);
      setUserInput("");
      setHint(false);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-8 md:p-12 border-2 border-red-200 shadow-xl text-center"
      >
        <div className="text-8xl mb-6">🎉</div>
        <h3 className="text-3xl md:text-4xl font-bold text-red-700 mb-4">
          Amazing, Sushant!
        </h3>
        <p className="text-2xl md:text-3xl text-red-600 mb-2">
          You unscrambled {score} out of {words.length} words!
        </p>
        <p className="text-lg text-red-700 mb-6">
          {score === words.length 
            ? "Perfect! You&apos;re a word wizard! 💖"
            : score >= words.length / 2
            ? "Great job! You know your love words! 💕"
            : "Keep practicing! 💗"}
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="rounded-full bg-gradient-to-r from-red-500 to-red-600 px-8 py-3 text-white font-semibold text-lg"
        >
          Play Again
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 md:p-8 border-2 border-red-200 shadow-xl"
    >
      <div className="flex justify-between items-center mb-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="rounded-full bg-red-500 px-4 py-2 text-white font-semibold"
        >
          ← Back
        </motion.button>
        <p className="text-lg font-bold text-red-700">
          Word {currentWordIndex + 1} of {words.length} | Score: {score}
        </p>
      </div>

      <div className="text-center space-y-6">
        <div>
          <h3 className="text-xl text-red-700 mb-4">Unscramble this word:</h3>
          <div className="text-5xl md:text-6xl font-bold text-red-800 mb-2 tracking-wider">
            {currentWord.scrambled}
          </div>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="Type your answer..."
            className="w-full rounded-xl border-2 border-red-300 p-4 text-xl text-center font-semibold text-red-800 focus:outline-none focus:border-red-500"
          />

          {hint && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-600 italic"
            >
              💡 Hint: {currentWord.hint}
            </motion.p>
          )}

          {isCorrect && userInput && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-4xl mb-2"
            >
              ✅ Correct!
            </motion.div>
          )}

          <div className="flex gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setHint(!hint)}
              className="rounded-full bg-red-400 px-6 py-2 text-white font-semibold"
            >
              {hint ? "Hide Hint" : "Show Hint"}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSubmit}
              disabled={!userInput}
              className="rounded-full bg-gradient-to-r from-red-500 to-red-600 px-6 py-2 text-white font-semibold disabled:opacity-50"
            >
              Submit
            </motion.button>
            {isCorrect && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNext}
                className="rounded-full bg-green-500 px-6 py-2 text-white font-semibold"
              >
                Next →
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Love Fortune Wheel Game Component
function LoveFortuneWheelGame({ onBack }: { onBack: () => void }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  
  const fortunes = [
    { text: "You deserve a big hug today! 🤗", emoji: "🤗" },
    { text: "Give your partner 3 compliments! 💕", emoji: "💕" },
    { text: "Plan a surprise date this week! 🌹", emoji: "🌹" },
    { text: "You&apos;re made of love and sunshine! ☀️", emoji: "☀️" },
    { text: "Say &apos;I love you&apos; 3 times today! 💖", emoji: "💖" },
    { text: "Cook something special together! 👩‍🍳", emoji: "👩‍🍳" },
    { text: "Your love story is epic! 📖", emoji: "📖" },
    { text: "Dance together right now! 💃", emoji: "💃" },
    { text: "Write a love note today! 💌", emoji: "💌" },
    { text: "You&apos;re the best Valentine ever! 🏆", emoji: "🏆" },
    { text: "Share your favorite memory together! 📸", emoji: "📸" },
    { text: "Plan a future adventure! ✈️", emoji: "✈️" },
  ];

  const segmentAngle = 360 / fortunes.length;

  const handleSpin = () => {
    if (spinning) return;
    
    setSpinning(true);
    setResult(null);
    
    const extraRotations = 5 + Math.random() * 3;
    const randomSegment = Math.floor(Math.random() * fortunes.length);
    const targetAngle = 360 * extraRotations + (360 - randomSegment * segmentAngle - segmentAngle / 2);
    const newRotation = rotation + targetAngle;
    
    setRotation(newRotation);
    
    const spinDuration = 4000;
    const resultDelay = spinDuration - 300;
    
    setTimeout(() => {
      setResult(fortunes[randomSegment].text);
      setSpinning(false);
    }, resultDelay);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 md:p-8 border-2 border-red-200 shadow-xl"
    >
      <div className="flex justify-between items-center mb-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="rounded-full bg-red-500 px-4 py-2 text-white font-semibold"
        >
          ← Back
        </motion.button>
        <h3 className="text-xl font-bold text-red-700">Love Fortune Wheel</h3>
      </div>

      <div className="flex flex-col items-center">
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="mb-8 p-6 rounded-2xl bg-white/80 backdrop-blur border-2 border-red-200 shadow-lg max-w-md text-center w-full"
          >
            <p className="text-2xl md:text-3xl font-bold text-red-700">{result}</p>
            <p className="text-red-600 mt-2">Your romantic fortune, Sushant! ✨</p>
          </motion.div>
        )}

        <div className="relative w-72 h-72 md:w-96 md:h-96 mb-8">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20 text-5xl drop-shadow-lg">
            🔻
          </div>
          
          <motion.div
            className="relative w-full h-full rounded-full overflow-hidden border-4 border-red-400 shadow-2xl"
            style={{
              background: `conic-gradient(${fortunes.map((_, i) => 
                `${i % 2 === 0 ? '#fecaca' : '#fca5a5'} ${i * segmentAngle}deg ${(i + 1) * segmentAngle}deg`
              ).join(', ')})`
            }}
            animate={{ rotate: rotation }}
            transition={{ duration: 4, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-red-600 border-4 border-white shadow-lg flex items-center justify-center text-2xl z-10">
              💕
            </div>
          </motion.div>
        </div>

        <motion.button
          whileHover={{ scale: spinning ? 1 : 1.05 }}
          whileTap={{ scale: spinning ? 1 : 0.95 }}
          onClick={handleSpin}
          disabled={spinning}
          className="rounded-full bg-gradient-to-r from-red-500 to-red-600 px-10 py-4 text-xl font-bold text-white shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {spinning ? "Spinning..." : "Spin the Wheel! 🎡"}
        </motion.button>
      </div>
    </motion.div>
  );
}
