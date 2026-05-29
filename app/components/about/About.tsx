"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative z-[2] min-h-screen flex items-center justify-center overflow-hidden px-6 py-32">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-cyan-500/5 blur-[120px]" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff11_1px,transparent_1px),linear-gradient(to_bottom,#ffffff11_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Floating Glow */}
      <motion.div
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[10%] left-[5%] w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full"
      />

      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full"
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
        viewport={{ once: true }}
        className="relative z-[2] max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center"
      >

        {/* Left Side */}
        <div>

          <p className="uppercase tracking-[0.4em] text-zinc-500 text-sm mb-6">
            About Me
          </p>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent">
            Building modern full stack experiences.
          </h2>

        </div>

        {/* Right Side */}
        <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">

          <p>
            I’m a Full Stack Developer passionate about creating immersive,
            scalable, and high-performance web applications with modern frontend
            engineering and backend architecture.
          </p>

          <p>
            My focus is on crafting visually engaging user experiences while
            maintaining clean code structure, optimized performance, and scalable
            development practices.
          </p>

          <p>
            I work with technologies like React, Next.js, Tailwind CSS,
            Framer Motion, Three.js, Node.js, Express.js, and MongoDB to build
            modern digital products.
          </p>

        </div>

      </motion.div>

    </section>
  );
}