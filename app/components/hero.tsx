"use client";

import { motion } from "framer-motion";
import MagneticButton from "./common/MagneticButton";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">

      {/* Top Glow */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-purple-500/20 blur-[140px] rounded-full"
      />

      {/* Bottom Glow */}
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-20%] right-[-10%] w-125 h-125 bg-cyan-500/20 blur-[140px] rounded-full"
      />

      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff11_1px,transparent_1px),linear-gradient(to_bottom,#ffffff11_1px,transparent_1px)] bg-size-[60px_60px]" />

      {/* Main Content */}
      <div className="relative z-10 text-center px-6">

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="uppercase tracking-[0.5em] text-zinc-500 text-sm mb-6"
        >
          Full Stack Developer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{
  opacity: 1,
  y: 0,
  scale: [0.95, 1],
}}
          transition={{ duration: 1.2 }}
          className="text-7xl md:text-[10rem] font-black tracking-tight bg-linear-to-r from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent"
        >
          NANCY
        </motion.h1>

        <motion.div
  initial={{ width: 0 }}
  animate={{ width: "180px" }}
  transition={{
    delay: 0.8,
    duration: 1.2,
  }}
  className="h-0.5 bg-linear-to-r from-purple-500 to-cyan-500 mx-auto mt-6 rounded-full"
/>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-6 mb-10 text-zinc-400 text-lg md:text-xl max-w-3xl mx-auto"
        >
         Full Stack Developer crafting scalable, immersive, and high-performance web experiences.
        </motion.p>

       
        {/* Buttons */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 1, duration: 1 }}
  className="mt-20 flex flex-wrap items-center justify-center gap-6"
>
<MagneticButton> 
  <button className="mt-10 px-8 py-4 bg-white text-black rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:bg-zinc-200">
    View Projects
  </button>
  </MagneticButton>

<MagneticButton>
  <button className="px-8 py-4 p-5  border border-zinc-600 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-white hover:text-black hover:scale-105">
    Contact Me
  </button>
  </MagneticButton>

</motion.div>

      </div>

    </section>
  );
}