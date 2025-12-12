import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Onboarding = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('jk_onboarding_seen');
    if (!hasSeenOnboarding) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setStep(1);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('jk_onboarding_seen', 'true');
  };

  const tips = [
    { icon: '👆', text: 'Tap the card to flip and see the meaning' },
    { icon: '👉', text: 'Swipe right if you know it' },
    { icon: '👈', text: 'Swipe left to review again later' },
  ];

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={handleDismiss}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Welcome to Kotoba! 📚
            </h3>
            <div className="space-y-3 mb-6">
              {tips.map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: step >= index ? 1 : 0.3, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="flex items-center space-x-3"
                >
                  <span className="text-2xl">{tip.icon}</span>
                  <span className="text-gray-700">{tip.text}</span>
                </motion.div>
              ))}
            </div>
            <button
              onClick={handleDismiss}
              className="w-full py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              Got it!
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

