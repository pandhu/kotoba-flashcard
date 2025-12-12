import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CardStack } from './components/CardStack';
import { Onboarding } from './components/Onboarding';
import { Flashcard } from './types';
import { getSessionSize, saveSessionSize, getCompletedIds } from './utils/storage';
import deckData from './data/deck.json';

function App() {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [filteredCards, setFilteredCards] = useState<Flashcard[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [progress, setProgress] = useState({ known: 0, total: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [sessionSize, setSessionSize] = useState(getSessionSize());

  useEffect(() => {
    // Simulate loading delay for smooth entry
    setTimeout(() => {
      setCards(deckData as Flashcard[]);
      setFilteredCards(deckData as Flashcard[]);
      setIsLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    // Filter out completed cards and apply level filter
    const completedIds = getCompletedIds();
    let available = cards.filter(c => !completedIds.includes(c.id));
    
    if (selectedLevel !== null) {
      available = available.filter(c => c.n_level === selectedLevel);
    }
    
    setFilteredCards(available);
  }, [selectedLevel, cards]);

  const handleSessionSizeChange = (newSize: number) => {
    setSessionSize(newSize);
    saveSessionSize(newSize);
  };

  const levels = Array.from(new Set(cards.map(c => c.n_level))).sort();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="text-4xl"
        >
          📚
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <Onboarding />
      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="text-5xl font-bold text-gray-800 mb-2"
          >
            Kotoba Flashcard
          </motion.h1>
          <p className="text-gray-600 mb-4">Learn Japanese vocabulary with ease</p>
          
          {/* Progress Indicator */}
          <div className="inline-flex items-center space-x-4 bg-white rounded-full px-6 py-3 shadow-md">
            <span className="text-sm font-medium text-gray-700">
              Progress: {progress.known} / {progress.total}
            </span>
            <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(progress.known / progress.total) * 100}%` }}
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-600"
              />
            </div>
          </div>
        </div>

        {/* Session Size Control */}
        <div className="flex justify-center mb-6">
          <div className="bg-white rounded-lg p-4 shadow-md">
            <label className="block text-sm font-medium text-gray-700 mb-2 text-center">
              Cards per Session
            </label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => handleSessionSizeChange(Math.max(5, sessionSize - 5))}
                className="px-3 py-1 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
                disabled={sessionSize <= 5}
              >
                −
              </button>
              <input
                type="number"
                min="5"
                max="50"
                value={sessionSize}
                onChange={(e) => {
                  const value = parseInt(e.target.value, 10);
                  if (!isNaN(value) && value >= 5 && value <= 50) {
                    handleSessionSizeChange(value);
                  }
                }}
                className="w-20 text-center border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={() => handleSessionSizeChange(Math.min(50, sessionSize + 5))}
                className="px-3 py-1 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
                disabled={sessionSize >= 50}
              >
                +
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              {filteredCards.length} available cards
            </p>
          </div>
        </div>

        {/* Level Filter */}
        {levels.length > 0 && (
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-white rounded-lg p-1 shadow-md">
              <button
                onClick={() => setSelectedLevel(null)}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  selectedLevel === null
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                All
              </button>
              {levels.map(level => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-4 py-2 rounded-md font-medium transition-colors ${
                    selectedLevel === level
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  N{level}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Card Stack */}
        <CardStack
          cards={filteredCards}
          onProgressUpdate={(known, total) => setProgress({ known, total })}
          sessionSize={sessionSize}
        />

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-center text-sm text-gray-500"
        >
          <p>💡 Tip: Tap to flip • Swipe right if you know it • Swipe left to retry</p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default App;

