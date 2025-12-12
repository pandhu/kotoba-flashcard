import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { Flashcard } from '../types';

interface CardProps {
  card: Flashcard;
  onSwipe: (direction: 'left' | 'right') => void;
  zIndex: number;
  offset: number;
}

export const Card = ({ card, onSwipe, zIndex, offset }: CardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 300], [-25, 25]);
  const opacity = useTransform(x, [-300, -100, 0, 100, 300], [0, 1, 1, 1, 0]);

  const isTop = zIndex === 0;

  // Reset flip state and position when card becomes top card
  useEffect(() => {
    if (isTop) {
      setIsFlipped(false);
      x.set(0);
    }
  }, [isTop, card.id, x]);

  const handleDragEnd = (_event: any, info: any) => {
    if (!isTop) return;

    const threshold = 100;
    const velocity = info.velocity.x;

    if (Math.abs(info.offset.x) > threshold || Math.abs(velocity) > 500) {
      // Swipe confirmed - trigger callback
      if (info.offset.x > 0 || velocity > 0) {
        onSwipe('right');
      } else {
        onSwipe('left');
      }
    } else {
      // Snap back to center
      x.set(0);
    }
  };

  return (
    <motion.div
      className="absolute w-full max-w-md mx-auto"
      style={{
        zIndex: 100 - zIndex,
        x: isTop ? x : offset * 2,
        y: offset * 1,
        rotate: isTop ? rotate : offset * 0.5,
        opacity: isTop ? opacity : 0.7 - offset * 0.1,
        scale: isTop ? 1 : 0.95 - offset * 0.02,
      }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: -300, right: 300 }}
      dragElastic={0.2}
      onDragEnd={handleDragEnd}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <motion.div
        className="relative w-full h-[500px] cursor-grab active:cursor-grabbing"
        onClick={(e) => {
          if (isTop && !e.defaultPrevented) {
            setIsFlipped(!isFlipped);
          }
        }}
        whileTap={isTop ? { scale: 0.98 } : {}}
        style={{ pointerEvents: isTop ? 'auto' : 'none' }}
      >
        <AnimatePresence mode="wait">
          {!isFlipped ? (
            <motion.div
              key="front"
              initial={{ rotateY: 90 }}
              animate={{ rotateY: 0 }}
              exit={{ rotateY: -90 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-white rounded-2xl card-shadow-lg p-8 flex flex-col items-center justify-center space-y-6"
              style={{ left: 0, top: 0, right: 0, bottom: 0 }}
            >
              <div className="text-6xl font-bold text-gray-800 mb-4">
                {card.kanji}
              </div>
    
              <div className="text-sm text-gray-500 mt-4">
                Tap to flip
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="back"
              initial={{ rotateY: -90 }}
              animate={{ rotateY: 0 }}
              exit={{ rotateY: 90 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl card-shadow-lg p-8 flex flex-col text-white"
              style={{ left: 0, top: 0, right: 0, bottom: 0 }}
            >
              <div className="text-center mb-6">
                <div className="text-4xl font-bold mb-2">{card.kanji}</div>
                <div className="text-2xl text-indigo-100">{card.kana}</div>
              </div>
              
              <div className="flex-1 flex flex-col justify-center space-y-6">
                <div className="text-center">
                  <div className="text-sm text-indigo-200 mb-1">Meaning</div>
                  <div className="text-3xl font-bold">{card.meaning}</div>
                </div>
                
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <div className="text-sm text-indigo-200 mb-2">Japanese</div>
                  <div className="text-lg leading-relaxed">{card.jap_sentence}</div>
                </div>
                
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <div className="text-sm text-indigo-200 mb-2">English</div>
                  <div className="text-lg leading-relaxed">{card.eng_sentence}</div>
                </div>
              </div>
              
              <div className="text-xs text-center text-indigo-200 mt-4">
                Swipe right if you know it • Swipe left to retry
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

