"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  
  // Smooth the progress value
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[9999]"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400" />
        
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 blur-sm opacity-50" />
      </motion.div>

      {/* Progress Indicator Dot */}
      <motion.div
        style={{
          left: useSpring(scrollYProgress, {
            stiffness: 100,
            damping: 30,
          }),
        }}
        className="fixed top-0 w-3 h-3 -translate-y-1/4 z-[10000] pointer-events-none hidden md:block"
      >
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-0 w-3 h-3 rounded-full bg-cyan-400"
          style={{
            boxShadow: "0 0 15px rgba(34, 211, 238, 0.8), 0 0 30px rgba(34, 211, 238, 0.4)",
          }}
        />
      </motion.div>
    </>
  );
}
