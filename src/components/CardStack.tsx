import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from './Card';
import { Flashcard } from '../types';
import { 
  addCompletedIds
} from '../utils/storage';

interface CardStackProps {
  cards: Flashcard[];
  onProgressUpdate: (known: number, total: number) => void;
  sessionSize: number;
}

export const CardStack = ({ cards, onProgressUpdate, sessionSize }: CardStackProps) => {
  const [activeCards, setActiveCards] = useState<Flashcard[]>([]);
  const [removingCardId, setRemovingCardId] = useState<number | null>(null);
  const [sessionKnownIds, setSessionKnownIds] = useState<number[]>([]);

  useEffect(() => {
    // Initialize active cards - cards are already filtered (completed excluded) by App component
    // Limit to session size
    const sessionCards = cards.slice(0, sessionSize);
    setActiveCards(sessionCards);
    setSessionKnownIds([]);
  }, [cards, sessionSize]);

  useEffect(() => {
    onProgressUpdate(sessionKnownIds.length, activeCards.length || sessionSize);
  }, [sessionKnownIds.length, activeCards.length, sessionSize, onProgressUpdate]);

  const handleSwipe = (direction: 'left' | 'right') => {
    if (activeCards.length === 0) return;

    const currentCard = activeCards[0];
    setRemovingCardId(currentCard.id);

    setTimeout(() => {
      if (direction === 'right') {
        // Mark as known in this session
        const newSessionKnownIds = [...sessionKnownIds, currentCard.id];
        setSessionKnownIds(newSessionKnownIds);
        // Remove from active cards
        const newActiveCards = activeCards.slice(1);
        setActiveCards(newActiveCards);
        
        // If session is complete (all cards swiped right), mark them as completed
        if (newActiveCards.length === 0) {
          addCompletedIds(newSessionKnownIds);
        }
      } else {
        // Swipe left - move card to end of queue for retry
        const remainingCards = activeCards.slice(1);
        const newActiveCards = [...remainingCards, currentCard];
        setActiveCards(newActiveCards);
        // Remove from session known if it was previously known
        setSessionKnownIds(sessionKnownIds.filter(id => id !== currentCard.id));
      }
      setRemovingCardId(null);
    }, 300);
  };

  if (activeCards.length === 0) {
    const completedCount = sessionKnownIds.length;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-20"
      >
        <div className="text-4xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Session Complete!</h2>
        <p className="text-gray-600 mb-2">
          You've completed {completedCount} card{completedCount !== 1 ? 's' : ''} in this session.
        </p>
        {completedCount > 0 && (
          <p className="text-sm text-indigo-600 mb-4">
            These cards are now marked as completed and won't appear in future sessions.
          </p>
        )}
        <button
          onClick={() => {
            // Reset session state - cards prop will update from App component
            const sessionCards = cards.slice(0, sessionSize);
            setActiveCards(sessionCards);
            setSessionKnownIds([]);
          }}
          className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
        >
          Start New Session
        </button>
      </motion.div>
    );
  }

  return (
    <div className="relative h-[500px] w-full max-w-md mx-auto">
      <AnimatePresence mode="popLayout">
        {activeCards.slice(0, 3).map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ 
              scale: 0.8, 
              opacity: 0,
              y: 50
            }}
            animate={{ 
              scale: removingCardId === card.id ? 0 : 1,
              opacity: removingCardId === card.id ? 0 : 1,
              y: 0
            }}
            exit={{
              scale: 0,
              opacity: 0,
            }}
            transition={{ duration: 0.3, type: 'spring', stiffness: 300, damping: 30 }}
          >
            <Card
              card={card}
              onSwipe={handleSwipe}
              zIndex={index}
              offset={index * 4}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

