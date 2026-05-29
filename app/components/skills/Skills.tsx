"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import {
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiThreedotjs,
  SiMongodb,
  SiExpress,
  SiGreensock,
} from "react-icons/si";

const skills = [
  { icon: <FaReact />, name: "React", angle: 0, color: "text-cyan-400", glow: "rgba(34, 211, 238, 0.5)" },
  { icon: <SiNextdotjs />, name: "Next.js", angle: 36, color: "text-zinc-200", glow: "rgba(255, 255, 255, 0.3)" },
  { icon: <SiTypescript />, name: "TypeScript", angle: 72, color: "text-blue-400", glow: "rgba(59, 130, 246, 0.5)" },
  { icon: <SiTailwindcss />, name: "Tailwind", angle: 108, color: "text-cyan-300", glow: "rgba(103, 232, 249, 0.5)" },
  { icon: <SiFramer />, name: "Framer", angle: 144, color: "text-purple-400", glow: "rgba(192, 132, 252, 0.5)" },
  { icon: <SiGreensock />, name: "GSAP", angle: 180, color: "text-green-400", glow: "rgba(74, 222, 128, 0.5)" },
  { icon: <SiThreedotjs />, name: "Three.js", angle: 216, color: "text-zinc-300", glow: "rgba(212, 212, 216, 0.3)" },
  { icon: <SiMongodb />, name: "MongoDB", angle: 252, color: "text-green-500", glow: "rgba(34, 197, 94, 0.5)" },
  { icon: <SiExpress />, name: "Express", angle: 288, color: "text-zinc-400", glow: "rgba(161, 161, 170, 0.3)" },
  { icon: <FaNodeJs />, name: "Node.js", angle: 324, color: "text-green-400", glow: "rgba(74, 222, 128, 0.5)" },
];

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background section-padding"
    >
      {/* Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-[700px] h-[700px] bg-cyan-500/10 blur-[180px] rounded-full"
      />

      {/* Grid */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div
        ref={containerRef}
        className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center"
      >
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="uppercase tracking-[0.5em] text-cyan-400 text-sm mb-6 flex items-center justify-center gap-3"
          >
            <span className="w-8 h-[1px] bg-cyan-400" />
            Skills & Technologies
            <span className="w-8 h-[1px] bg-cyan-400" />
          </motion.p>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black gradient-text">
            Tech Ecosystem
          </h2>
        </motion.div>

        {/* Orbit System */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto w-[320px] h-[320px] md:w-[560px] md:h-[560px] flex items-center justify-center"
        >
          {/* Animated Rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute w-full h-full rounded-full border border-cyan-500/20"
            style={{ boxShadow: "0 0 40px rgba(34, 211, 238, 0.1), inset 0 0 40px rgba(34, 211, 238, 0.05)" }}
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="absolute w-[75%] h-[75%] rounded-full border border-white/10"
          />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute w-[50%] h-[50%] rounded-full border border-white/5"
          />

          {/* Center Glow Pulse */}
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute w-[200px] h-[200px] md:w-[220px] md:h-[220px] rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-[60px]"
          />

          {/* Skills Orbit */}
          {skills.map((skill, index) => {
            const radius = 130; // mobile
            const mdRadius = 230; // desktop
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
                className="absolute top-1/2 left-1/2"
                style={{
                  transform: `translate(-50%, -50%) rotate(${skill.angle}deg) translateY(-${radius}px) rotate(-${skill.angle}deg)`,
                }}
              >
                <style jsx>{`
                  @media (min-width: 768px) {
                    div {
                      transform: translate(-50%, -50%) rotate(${skill.angle}deg) translateY(-${mdRadius}px) rotate(-${skill.angle}deg) !important;
                    }
                  }
                `}</style>

                <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 3 + index * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={{
                    scale: 1.15,
                    y: -5,
                  }}
                  className="group flex flex-col items-center"
                >
                  {/* Glow on hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 blur-2xl rounded-full transition-opacity duration-500"
                    style={{ backgroundColor: skill.glow }}
                  />

                  {/* Icon Container */}
                  <div
                    className="relative w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/10 bg-zinc-900/80 backdrop-blur-xl flex items-center justify-center text-xl md:text-2xl transition-all duration-500 group-hover:border-white/30 group-hover:bg-zinc-800/80"
                    style={{
                      boxShadow: `0 0 30px rgba(255, 255, 255, 0.05)`,
                    }}
                  >
                    <span className={`${skill.color} transition-all duration-300 group-hover:scale-110`}>
                      {skill.icon}
                    </span>
                  </div>

                  {/* Label */}
                  <motion.p
                    initial={{ opacity: 0.6 }}
                    whileHover={{ opacity: 1 }}
                    className="mt-2 md:mt-3 text-xs md:text-sm text-zinc-500 group-hover:text-white transition duration-300 whitespace-nowrap font-medium"
                  >
                    {skill.name}
                  </motion.p>
                </motion.div>
              </motion.div>
            );
          })}

          {/* Center Content */}
          <motion.div
            animate={{
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <p className="uppercase tracking-[0.4em] text-zinc-500 text-xs mb-2">
                Full Stack
              </p>

              <h3 className="text-2xl md:text-4xl lg:text-5xl font-black text-white leading-none">
                DEVELOPER
              </h3>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mt-3 w-20 md:w-24 h-[2px] bg-gradient-to-r from-purple-500 via-cyan-500 to-purple-500 mx-auto rounded-full origin-center"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
