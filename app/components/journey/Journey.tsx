"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    year: "2023",
    title: "Programming Journey",
    description:
      "Started learning programming fundamentals and web development using HTML, CSS and JavaScript.",
  },
  {
    year: "2024",
    title: "Frontend Development",
    description:
      "Built responsive websites and interactive user interfaces with modern frontend practices.",
  },
  {
    year: "2025",
    title: "Full Stack Development",
    description:
      "Worked with React.js, Node.js, Express.js and MongoDB to build complete web applications.",
  },
  {
    year: "2026",
    title: "Production Projects",
    description:
      "Built Portfolio, Kanban Board, Invoice Builder, Recipe CRUD and Authentication System.",
  },
];

export default function Journey() {
  return (
    <section
      id="journey"
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-[300px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full" />

      <div className="absolute bottom-20 right-20 w-[300px] h-[300px] bg-purple-500/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-24">

          <p className="uppercase tracking-[0.5em] text-zinc-500 text-sm mb-6">
            Career Journey
          </p>

          <h2 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent">
            Growth Timeline
          </h2>

        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Center Line */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[2px] h-full bg-white/10 hidden md:block">

            <motion.div
              animate={{
                y: ["-100%", "100%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute top-0 left-0 w-full h-[120px] bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
            />

          </div>

          <div className="space-y-24">

            {timeline.map((item, index) => (

              <motion.div
                key={item.year}
                initial={{
                  opacity: 0,
                  y: 80,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.8,
                }}
                viewport={{ once: true }}
                className={`relative flex ${
                  index % 2 === 0
                    ? "md:justify-start"
                    : "md:justify-end"
                }`}
              >

                {/* Dot */}
                <div className="hidden md:block absolute left-1/2 top-10 -translate-x-1/2 z-20">

                  <div className="w-5 h-5 rounded-full bg-cyan-400 shadow-[0_0_25px_#22d3ee]" />

                </div>

                {/* Card */}
                <motion.div
                  whileHover={{
                    y: -6,
                    scale: 1.02,
                  }}
                  className="w-full md:w-[45%] bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[28px] p-8 hover:border-cyan-400/30 transition-all duration-500"
                >

                  <p className="text-cyan-400 text-5xl font-black mb-5">
                    {item.year}
                  </p>

                  <h3 className="text-2xl font-bold text-white mb-4">
                    {item.title}
                  </h3>

                  <div className="w-20 h-[3px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mb-5" />

                  <p className="text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>

                </motion.div>

              </motion.div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}