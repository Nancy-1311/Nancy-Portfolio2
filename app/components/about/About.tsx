"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3 + i * 0.15,
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1],
      },
    }),
  };

  const stats = [
    { value: "3+", label: "Years Learning" },
    { value: "10+", label: "Projects Built" },
    { value: "5+", label: "Technologies" },
  ];

  return (
    <section
      id="about"
      className="relative z-[2] min-h-screen flex items-center justify-center overflow-hidden section-padding"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/3 to-transparent" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Floating Glow */}
      <motion.div
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[10%] left-[5%] w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full"
      />

      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full"
      />

      {/* Content */}
      <div ref={containerRef} className="relative z-[2] max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 1,
            ease: [0.215, 0.61, 0.355, 1],
          }}
          className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center"
        >
          {/* Left Side */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="uppercase tracking-[0.4em] text-cyan-400 text-sm mb-6 flex items-center gap-3"
            >
              <span className="w-8 h-[1px] bg-cyan-400" />
              About Me
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] gradient-text mb-8"
            >
              Building modern
              <br />
              <span className="text-white">full stack</span>
              <br />
              experiences.
            </motion.h2>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex gap-8 mt-10"
            >
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <motion.p
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                    className="text-4xl md:text-5xl font-black text-cyan-400"
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-zinc-500 text-sm mt-2 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Side */}
          <div className="space-y-6">
            {[
              "I'm a Full Stack Developer passionate about creating immersive, scalable, and high-performance web applications with modern frontend engineering and backend architecture.",
              "My focus is on crafting visually engaging user experiences while maintaining clean code structure, optimized performance, and scalable development practices.",
              "I work with technologies like React, Next.js, Tailwind CSS, Framer Motion, Three.js, Node.js, Express.js, and MongoDB to build modern digital products.",
            ].map((text, i) => (
              <motion.p
                key={i}
                custom={i}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={textVariants}
                className="text-zinc-400 text-lg leading-relaxed"
              >
                {text}
              </motion.p>
            ))}

            {/* Tech Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-3 pt-6"
            >
              {["React", "Next.js", "TypeScript", "Node.js", "MongoDB"].map(
                (tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.9 + i * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 rounded-full text-sm border border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:border-cyan-400/30 hover:text-cyan-400 transition-all duration-300"
                  >
                    {tech}
                  </motion.span>
                )
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
