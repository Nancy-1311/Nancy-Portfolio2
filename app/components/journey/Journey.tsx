"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const timeline = [
  {
    year: "2023",
    title: "Programming Journey",
    description:
      "Started learning programming fundamentals and web development using HTML, CSS and JavaScript.",
    icon: "01",
  },
  {
    year: "2024",
    title: "Frontend Development",
    description:
      "Built responsive websites and interactive user interfaces with modern frontend practices.",
    icon: "02",
  },
  {
    year: "2025",
    title: "Full Stack Development",
    description:
      "Worked with React.js, Node.js, Express.js and MongoDB to build complete web applications.",
    icon: "03",
  },
  {
    year: "2026",
    title: "Production Projects",
    description:
      "Built Portfolio, Kanban Board, Invoice Builder, Recipe CRUD and Authentication System.",
    icon: "04",
  },
];

export default function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="journey"
      className="relative section-padding overflow-hidden"
    >
      {/* Background Glow */}
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-20 w-[350px] h-[350px] bg-cyan-500/10 blur-[140px] rounded-full"
      />

      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 right-20 w-[350px] h-[350px] bg-purple-500/10 blur-[140px] rounded-full"
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div ref={containerRef} className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 md:mb-28"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="uppercase tracking-[0.5em] text-cyan-400 text-sm mb-6 flex items-center justify-center gap-3"
          >
            <span className="w-8 h-[1px] bg-cyan-400" />
            Career Journey
            <span className="w-8 h-[1px] bg-cyan-400" />
          </motion.p>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black gradient-text">
            Growth Timeline
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[2px] h-full bg-gradient-to-b from-cyan-400/20 via-white/10 to-purple-400/20 hidden md:block">
            {/* Animated Glow */}
            <motion.div
              animate={{
                y: ["-100%", "100%"],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute top-0 left-0 w-full h-[150px] bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
            />
          </div>

          <div className="space-y-16 md:space-y-24">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.215, 0.61, 0.355, 1],
                }}
                viewport={{ once: true, margin: "-50px" }}
                className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-center gap-8 md:gap-0`}
              >
                {/* Center Dot */}
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 z-20">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    {/* Outer Ring */}
                    <motion.div
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      className="absolute inset-0 w-6 h-6 rounded-full border border-cyan-400/50"
                    />
                    {/* Inner Dot */}
                    <div
                      className="w-6 h-6 rounded-full bg-cyan-400 border-4 border-background"
                      style={{ boxShadow: "0 0 20px rgba(34, 211, 238, 0.6)" }}
                    />
                  </motion.div>
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ duration: 0.4 }}
                  className={`w-full md:w-[45%] ${
                    index % 2 === 0 ? "md:pr-16" : "md:pl-16"
                  }`}
                >
                  <div className="relative glass rounded-[24px] p-8 md:p-10 hover-glow overflow-hidden group">
                    {/* Card Shine */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>

                    {/* Year Badge */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      viewport={{ once: true }}
                      className="inline-flex items-center gap-3 mb-6"
                    >
                      <span className="text-6xl md:text-7xl font-black gradient-text-accent">
                        {item.year}
                      </span>
                      <span className="text-zinc-600 text-sm font-mono">
                        {item.icon}
                      </span>
                    </motion.div>

                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      {item.title}
                    </h3>

                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      viewport={{ once: true }}
                      className="w-16 h-[3px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mb-5 origin-left"
                    />

                    <p className="text-zinc-400 leading-relaxed text-base">
                      {item.description}
                    </p>
                  </div>
                </motion.div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* End Marker */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="hidden md:flex justify-center mt-16"
        >
          <div className="relative">
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 w-4 h-4 rounded-full bg-purple-500/50 blur-sm"
            />
            <div className="w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
