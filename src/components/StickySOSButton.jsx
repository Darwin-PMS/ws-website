import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StickySOSButton = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsExpanded(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleSOSClick = () => {
    if (!isExpanded) {
      setIsExpanded(true);
    } else {
      // Start countdown
      setCountdown(3);
      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev === 1) {
            clearInterval(interval);
            setCountdown(null);
            setIsExpanded(false);
            // Trigger actual SOS here
            alert('SOS ALERT SENT! This would trigger emergency contacts in the real app.');
            return null;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  const handleCancel = () => {
    setIsExpanded(false);
    setCountdown(null);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <div className="relative">
            {/* Expanded State - Quick Actions */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 20 }}
                  className="absolute bottom-full right-0 mb-4 bg-white rounded-2xl shadow-soft-lg p-4 min-w-[200px]"
                >
                  {/* Countdown Overlay */}
                  {countdown !== null && (
                    <div className="absolute inset-0 bg-emergency-600 rounded-2xl flex items-center justify-center z-10">
                      <span className="text-white text-4xl font-bold animate-ping">
                        {countdown}
                      </span>
                    </div>
                  )}

                  {/* Quick Actions */}
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-neutral-700 mb-2">
                      Quick Actions
                    </p>
                    <button className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-neutral-100 transition-colors">
                      <div className="w-8 h-8 bg-emergency-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-emergency-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-neutral-700">Send SOS</span>
                    </button>
                    <button className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-neutral-100 transition-colors">
                      <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-neutral-700">Share Location</span>
                    </button>
                    <button className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-neutral-100 transition-colors">
                      <div className="w-8 h-8 bg-success-100 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-neutral-700">Call Helpline</span>
                    </button>
                  </div>

                  {/* Cancel Button */}
                  <button
                    onClick={handleCancel}
                    className="w-full mt-3 py-2 text-sm text-neutral-500 hover:text-neutral-700 transition-colors"
                  >
                    Cancel
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main SOS Button */}
            <motion.button
              onClick={handleSOSClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                countdown !== null
                  ? 'bg-emergency-600 animate-pulse'
                  : 'bg-gradient-to-br from-emergency-500 to-emergency-600 hover:shadow-glow-emergency'
              }`}
              aria-label="Emergency SOS"
            >
              {/* Pulsing Ring */}
              <div className="absolute inset-0 rounded-full bg-emergency-500 animate-ping opacity-20" />
              
              {/* Icon/Text */}
              {countdown !== null ? (
                <span className="text-white font-bold text-xl">{countdown}</span>
              ) : (
                <span className="text-white font-bold text-lg">SOS</span>
              )}
            </motion.button>

            {/* Tooltip */}
            {!isExpanded && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="absolute top-1/2 -right-24 -translate-y-1/2 bg-neutral-900 text-white px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap"
              >
                Emergency SOS
                <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-neutral-900 rotate-45" />
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickySOSButton;
