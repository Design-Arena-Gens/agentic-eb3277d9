'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WhisperOfIce() {
  const [stage, setStage] = useState<'initial' | 'cracking' | 'melting' | 'ripple'>('initial');
  const [soundsEnabled, setSoundsEnabled] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setStage('cracking'), 1000);
    const timer2 = setTimeout(() => setStage('melting'), 4000);
    const timer3 = setTimeout(() => setStage('ripple'), 8000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const enableSound = () => {
    setSoundsEnabled(true);
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* Ambient Background Gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-blue-950/30 via-black to-black" />

      {/* Click to enable sound overlay */}
      {!soundsEnabled && (
        <motion.button
          onClick={enableSound}
          className="absolute top-8 right-8 z-50 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full text-sm font-light tracking-wider hover:bg-white/20 transition-all border border-white/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          TAP FOR SOUND
        </motion.button>
      )}

      {/* Main Ice Cube Container */}
      <motion.div
        className="relative w-[90vw] max-w-[500px] aspect-square"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{
          scale: 1,
          opacity: 1,
          x: stage === 'melting' ? -25 : 0,
        }}
        transition={{
          duration: 1.5,
          x: { duration: 8, ease: 'linear' }
        }}
      >
        {/* Ice Cube */}
        <div className="relative w-full h-full">
          {/* Main Ice Block */}
          <motion.div
            className="absolute inset-0 rounded-3xl overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(179, 220, 255, 0.15) 0%, rgba(230, 244, 255, 0.25) 50%, rgba(179, 220, 255, 0.15) 100%)',
              backdropFilter: 'blur(20px)',
              border: '2px solid rgba(179, 220, 255, 0.3)',
              boxShadow: '0 8px 32px rgba(77, 166, 255, 0.2), inset 0 4px 16px rgba(255, 255, 255, 0.1)',
            }}
            animate={{
              opacity: stage === 'melting' ? 0.3 : 1,
              scale: stage === 'melting' ? 1.05 : 1,
            }}
            transition={{ duration: 4, delay: stage === 'melting' ? 0 : 0 }}
          >
            {/* Frost Texture Overlay */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.4) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.3) 0%, transparent 40%)',
              }}
            />
          </motion.div>

          {/* Rose Inside Ice */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0.4, scale: 0.9 }}
            animate={{
              opacity: stage === 'melting' ? 1 : 0.6,
              scale: stage === 'melting' ? 1 : 0.92,
            }}
            transition={{ duration: 2 }}
          >
            {/* Rose Petals - SVG Representation */}
            <svg width="200" height="200" viewBox="0 0 200 200" className="drop-shadow-2xl">
              {/* Center */}
              <ellipse cx="100" cy="100" rx="15" ry="15" fill="rgba(255, 182, 193, 0.9)" />

              {/* Inner petals */}
              <ellipse cx="85" cy="100" rx="20" ry="25" fill="rgba(255, 192, 203, 0.8)" transform="rotate(-20 85 100)" />
              <ellipse cx="115" cy="100" rx="20" ry="25" fill="rgba(255, 192, 203, 0.8)" transform="rotate(20 115 100)" />
              <ellipse cx="100" cy="85" rx="20" ry="25" fill="rgba(255, 192, 203, 0.8)" transform="rotate(70 100 85)" />
              <ellipse cx="100" cy="115" rx="20" ry="25" fill="rgba(255, 192, 203, 0.8)" transform="rotate(-70 100 115)" />

              {/* Outer petals */}
              <ellipse cx="70" cy="100" rx="25" ry="30" fill="rgba(255, 182, 193, 0.7)" transform="rotate(-30 70 100)" />
              <ellipse cx="130" cy="100" rx="25" ry="30" fill="rgba(255, 182, 193, 0.7)" transform="rotate(30 130 100)" />
              <ellipse cx="100" cy="70" rx="25" ry="30" fill="rgba(255, 182, 193, 0.7)" transform="rotate(60 100 70)" />
              <ellipse cx="100" cy="130" rx="25" ry="30" fill="rgba(255, 182, 193, 0.7)" transform="rotate(-60 100 130)" />

              {/* Diagonal petals */}
              <ellipse cx="75" cy="75" rx="22" ry="28" fill="rgba(255, 182, 193, 0.65)" transform="rotate(-45 75 75)" />
              <ellipse cx="125" cy="75" rx="22" ry="28" fill="rgba(255, 182, 193, 0.65)" transform="rotate(45 125 75)" />
              <ellipse cx="75" cy="125" rx="22" ry="28" fill="rgba(255, 182, 193, 0.65)" transform="rotate(-135 75 125)" />
              <ellipse cx="125" cy="125" rx="22" ry="28" fill="rgba(255, 182, 193, 0.65)" transform="rotate(135 125 125)" />
            </svg>

            {/* Rose Glow Effect */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div
                className="w-[200px] h-[200px] rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(255, 182, 193, 0.4) 0%, transparent 70%)',
                  filter: 'blur(30px)',
                }}
              />
            </motion.div>
          </motion.div>

          {/* Crack Lines */}
          <AnimatePresence>
            {stage !== 'initial' && (
              <>
                {/* Crack Line 1 */}
                <motion.div
                  className="absolute top-1/3 left-1/4 w-32 h-0.5 origin-left"
                  style={{
                    background: 'linear-gradient(90deg, rgba(255,255,255,0.8) 0%, transparent 100%)',
                    transform: 'rotate(-15deg)',
                  }}
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 0.9 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />

                {/* Crack Line 2 */}
                <motion.div
                  className="absolute top-1/2 right-1/4 w-40 h-0.5 origin-right"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.8) 100%)',
                    transform: 'rotate(25deg)',
                  }}
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 0.9 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                />

                {/* Crack Line 3 */}
                <motion.div
                  className="absolute bottom-1/3 left-1/3 w-36 h-0.5 origin-left"
                  style={{
                    background: 'linear-gradient(90deg, rgba(255,255,255,0.8) 0%, transparent 100%)',
                    transform: 'rotate(10deg)',
                  }}
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 0.9 }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                />

                {/* Small branch cracks */}
                <motion.div
                  className="absolute top-[35%] left-[30%] w-16 h-0.5 origin-left"
                  style={{
                    background: 'linear-gradient(90deg, rgba(255,255,255,0.6) 0%, transparent 100%)',
                    transform: 'rotate(-45deg)',
                  }}
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 0.7 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                />

                <motion.div
                  className="absolute top-[52%] right-[28%] w-20 h-0.5 origin-right"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.6) 100%)',
                    transform: 'rotate(50deg)',
                  }}
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 0.7 }}
                  transition={{ duration: 0.3, delay: 0.7 }}
                />
              </>
            )}
          </AnimatePresence>

          {/* Silver Knife */}
          <AnimatePresence>
            {stage === 'cracking' && (
              <motion.div
                className="absolute top-1/4 left-1/4"
                initial={{ x: -100, y: -100, opacity: 0 }}
                animate={{ x: 0, y: 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                <div
                  className="w-2 h-24 rounded-full"
                  style={{
                    background: 'linear-gradient(180deg, rgba(192, 192, 192, 0.9) 0%, rgba(169, 169, 169, 0.7) 100%)',
                    boxShadow: '0 0 20px rgba(192, 192, 192, 0.5)',
                    transform: 'rotate(-15deg)',
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Water Droplets */}
          <AnimatePresence>
            {stage === 'melting' && (
              <>
                <motion.div
                  className="absolute bottom-0 left-1/2 w-2 h-2 bg-blue-200/70 rounded-full"
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 60, opacity: [0, 1, 0] }}
                  transition={{ duration: 2, delay: 0.5 }}
                />
                <motion.div
                  className="absolute bottom-0 left-[45%] w-1.5 h-1.5 bg-blue-200/70 rounded-full"
                  initial={{ y: -30, opacity: 0 }}
                  animate={{ y: 70, opacity: [0, 1, 0] }}
                  transition={{ duration: 2.2, delay: 1 }}
                />
                <motion.div
                  className="absolute bottom-0 left-[55%] w-1.5 h-1.5 bg-blue-200/70 rounded-full"
                  initial={{ y: -25, opacity: 0 }}
                  animate={{ y: 65, opacity: [0, 1, 0] }}
                  transition={{ duration: 2.1, delay: 1.5 }}
                />
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Velvet Surface Reflection */}
        <motion.div
          className="absolute -bottom-4 left-0 right-0 h-16 opacity-20"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(77, 166, 255, 0.3) 0%, transparent 70%)',
            filter: 'blur(20px)',
          }}
          animate={{
            opacity: stage === 'melting' ? 0.4 : 0.2,
          }}
          transition={{ duration: 2 }}
        />
      </motion.div>

      {/* Ripple Transition */}
      <AnimatePresence>
        {stage === 'ripple' && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Multiple ripple circles */}
            {[0, 0.3, 0.6].map((delay, i) => (
              <motion.div
                key={i}
                className="absolute w-24 h-24 rounded-full border-4 border-blue-300/50"
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 8, opacity: 0 }}
                transition={{
                  duration: 2,
                  delay,
                  ease: 'easeOut'
                }}
              />
            ))}

            {/* Full screen white flash transition */}
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.3, 0] }}
              transition={{ duration: 1.5, delay: 1 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side Lighting Effect */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1/3 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, rgba(179, 220, 255, 0.1) 0%, transparent 100%)',
        }}
      />

      {/* ASMR Audio Elements (placeholders for description) */}
      {soundsEnabled && (
        <audio autoPlay loop>
          {/* In a real implementation, you would have actual audio files */}
        </audio>
      )}

      {/* Title Overlay */}
      <motion.div
        className="absolute bottom-12 left-0 right-0 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <h1 className="text-2xl md:text-3xl font-light tracking-[0.3em] text-blue-100/80">
          WHISPER OF ICE
        </h1>
        <p className="text-xs md:text-sm font-light tracking-[0.2em] text-blue-200/60 mt-2">
          STUDIO ASMR EXPERIENCE
        </p>
      </motion.div>

      {/* Duration Indicator */}
      <motion.div
        className="absolute top-8 left-8 text-xs font-light tracking-wider text-blue-200/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        12s | 9:16
      </motion.div>

      {/* Progress Bar */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-64 h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-300 to-blue-500"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 12, ease: 'linear' }}
        />
      </div>
    </div>
  );
}
