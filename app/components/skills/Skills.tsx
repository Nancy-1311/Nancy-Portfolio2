"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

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
  { icon: FaReact, name: "React", color: "text-cyan-400", bg: "bg-cyan-400/10", border: "border-cyan-400/30" },
  { icon: SiNextdotjs, name: "Next.js", color: "text-white", bg: "bg-white/10", border: "border-white/30" },
  { icon: SiTypescript, name: "TypeScript", color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/30" },
  { icon: SiTailwindcss, name: "Tailwind", color: "text-cyan-300", bg: "bg-cyan-300/10", border: "border-cyan-300/30" },
  { icon: SiFramer, name: "Framer", color: "text-pink-400", bg: "bg-pink-400/10", border: "border-pink-400/30" },
  { icon: SiGreensock, name: "GSAP", color: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/30" },
  { icon: SiThreedotjs, name: "Three.js", color: "text-zinc-300", bg: "bg-zinc-300/10", border: "border-zinc-300/30" },
  { icon: SiMongodb, name: "MongoDB", color: "text-green-500", bg: "bg-green-500/10", border: "border-green-500/30" },
  { icon: SiExpress, name: "Express", color: "text-zinc-400", bg: "bg-zinc-400/10", border: "border-zinc-400/30" },
  { icon: FaNodeJs, name: "Node.js", color: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/30" },
];

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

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
        className="absolute w-[600px] h-[600px] bg-cyan-500/10 blur-[150px] rounded-full"
      />

      {/* Grid */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div
        ref={containerRef}
        className="relative z-10 w-full max-w-6xl mx-auto"
      >
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="uppercase tracking-[0.4em] text-cyan-400 text-sm mb-6 flex items-center justify-center gap-3"
          >
            <span className="w-8 h-[1px] bg-cyan-400" />
            Skills & Technologies
            <span className="w-8 h-[1px] bg-cyan-400" />
          </motion.p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black gradient-text mb-4">
            Tech Stack
          </h2>
          
          <p className="text-zinc-500 text-base md:text-lg max-w-xl mx-auto">
            Technologies I use to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6"
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            const isHovered = hoveredSkill === skill.name;
            
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ 
                  duration: 0.5, 
                  delay: 0.1 + index * 0.05,
                  ease: [0.215, 0.61, 0.355, 1]
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                onHoverStart={() => setHoveredSkill(skill.name)}
                onHoverEnd={() => setHoveredSkill(null)}
                className="group relative"
              >
                <div className={`
                  relative flex flex-col items-center justify-center
                  p-6 md:p-8 rounded-2xl
                  border ${isHovered ? skill.border : 'border-white/10'}
                  ${skill.bg} backdrop-blur-xl
                  transition-all duration-500 ease-out
                  hover:shadow-lg
                  overflow-hidden
                `}>
                  {/* Glow Effect */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 0.3 : 0 }}
                    className={`absolute inset-0 ${skill.bg} blur-xl`}
                  />
                  
                  {/* Shine Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none overflow-hidden rounded-2xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  </div>

                  {/* Icon */}
                  <motion.div
                    animate={{ 
                      scale: isHovered ? 1.1 : 1,
                      rotate: isHovered ? [0, -5, 5, 0] : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className={`relative z-10 text-3xl md:text-4xl ${skill.color} mb-4 transition-all duration-300`}
                  >
                    <Icon />
                  </motion.div>

                  {/* Name */}
                  <motion.p
                    animate={{ 
                      color: isHovered ? '#ffffff' : '#a1a1aa'
                    }}
                    className="relative z-10 text-sm md:text-base font-semibold text-center whitespace-nowrap transition-colors duration-300"
                  >
                    {skill.name}
                  </motion.p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 md:mt-20 text-center"
        >
          <div className="inline-flex flex-col items-center">
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-2xl rounded-full" />
              
              <div className="relative glass rounded-2xl px-8 py-6 md:px-10 md:py-8">
                <p className="uppercase tracking-[0.3em] text-zinc-500 text-xs mb-2">
                  Full Stack
                </p>
                <h3 className="text-2xl md:text-3xl font-black text-white">
                  DEVELOPER
                </h3>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="mt-3 w-full h-[2px] bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 rounded-full origin-center"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
