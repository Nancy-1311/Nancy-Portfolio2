"use client";

import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  isLoading: boolean;
}

export default function Loader({
  isLoading,
}: LoaderProps) {
  return (
    <AnimatePresence>

      {isLoading && (

        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.8,
            },
          }}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
        >

          {/* Glow */}
          <div className="absolute w-[400px] h-[400px] bg-cyan-500/10 blur-[140px] rounded-full" />

          <div className="text-center">

            <motion.h1
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
              }}
              className="text-7xl md:text-8xl font-black bg-gradient-to-r from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent"
            >
              NANCY
            </motion.h1>

            <motion.div
              initial={{
                width: 0,
              }}
              animate={{
                width: "220px",
              }}
              transition={{
                duration: 1.5,
              }}
              className="h-[3px] bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-8 rounded-full"
            />

            <motion.p
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.6,
              }}
              className="mt-8 tracking-[0.4em] uppercase text-zinc-500 text-sm"
            >
              Full Stack Developer
            </motion.p>

          </div>

        </motion.div>

      )}

    </AnimatePresence>
  );
}