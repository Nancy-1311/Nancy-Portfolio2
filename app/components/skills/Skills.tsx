"use client";

import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaJs,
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
  {
    icon: <FaReact />,
    name: "React",
    angle: 0,
    color: "text-cyan-400",
  },

  {
    icon: <SiNextdotjs />,
    name: "Next.js",
    angle: 36,
    color: "text-zinc-200",
  },

  {
    icon: <SiTypescript />,
    name: "TypeScript",
    angle: 72,
    color: "text-blue-400",
  },

  {
    icon: <SiTailwindcss />,
    name: "Tailwind",
    angle: 108,
    color: "text-cyan-300",
  },

  {
    icon: <SiFramer />,
    name: "Framer",
    angle: 144,
    color: "text-purple-400",
  },

  {
    icon: <SiGreensock />,
    name: "GSAP",
    angle: 180,
    color: "text-green-400",
  },

  {
    icon: <SiThreedotjs />,
    name: "Three.js",
    angle: 216,
    color: "text-zinc-300",
  },

  {
    icon: <SiMongodb />,
    name: "MongoDB",
    angle: 252,
    color: "text-green-500",
  },

  {
    icon: <SiExpress />,
    name: "Express",
    angle: 288,
    color: "text-zinc-400",
  },

  {
    icon: <FaNodeJs />,
    name: "Node.js",
    angle: 324,
    color: "text-green-400",
  },
];

export default function Skills() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black px-6 py-32">

      {/* Background Glow */}
      <div className="absolute w-175 h-175 bg-cyan-500/10 blur-[180px] rounded-full" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-size-[70px_70px]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="uppercase tracking-[0.5em] text-zinc-500 text-sm mb-6">
            Skills & Technologies
          </p>

          <h2 className="text-4xl md:text-6xl font-black bg-linear-to-r from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent">
            Tech Ecosystem
          </h2>

        </motion.div>

        {/* Orbit System */}
        <div className="relative mx-auto mt-10 w-140 h-140 flex items-center justify-center">

          {/* Rings */}
          <div className="absolute w-105 h-105 rounded-full border border-cyan-500/10 shadow-[0_0_30px_rgba(0,255,255,0.05)]" />

          <div className="absolute w-75 h-75 rounded-full border border-white/10" />

          <div className="absolute w-45 h-45 rounded-full border border-white/10" />

          


          

          {/* Skills Orbit */}
          <div className="absolute w-105 h-105">

            <div className="absolute w-105 h-105">

  {/* Floating Particles */}
  {Array.from({ length: 15 }).map((_, index) => (
    <motion.div
      key={index}
      animate={{
        y: [0, -20, 0],
        opacity: [0.2, 0.7, 0.2],
      }}
      transition={{
        duration: 4 + index,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute w-1 h-1 rounded-full bg-cyan-400"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
    />
  ))}
            
            {skills.map((skill, index) => (
              <div
                key={index}
                className="absolute top-1/2 left-1/2"
                style={{
                 transform: `
  translate(-50%, -50%)
  rotate(${skill.angle}deg)
  translateY(-210px)
  rotate(-${skill.angle}deg)
`,
                }}
              >

                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3 + index * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={{
                    scale: 1.12,
                  }}
                  className="group flex flex-col items-center"
                >

                  {/* Glow */}
                  <div className="absolute inset-0 bg-cyan-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition duration-500 rounded-full" />

                  {/* Icon */}
                  <div className="relative w-14 h-14 rounded-full border border-white/10 bg-white/4 backdrop-blur-2xl flex items-center justify-center text-2xl shadow-[0_0_30px_rgba(255,255,255,0.05)]">

                    <span className={skill.color}>
                      {skill.icon}
                    </span>

                  </div>

                  {/* Label */}
                  <p className="mt-3 text-sm text-zinc-400 group-hover:text-white transition duration-300 whitespace-nowrap">
                    {skill.name}
                  </p>

                </motion.div>

              </div>
            ))}

          </div>

          <motion.div
  animate={{
    scale: [1, 1.08, 1],
    opacity: [0.4, 0.7, 0.4],
  }}
  transition={{
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="absolute w-55 h-55 rounded-full bg-cyan-500/10 blur-[80px]"
/>

          {/* Center */}
          <motion.div
            animate={{
              scale: [1, 1.03, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center"
          >

            <p className="uppercase tracking-[0.5em] text-zinc-500 text-xs mb-2">
              Full Stack
            </p>

            <h3 className="leading-none text-3xl md:text-5xl font-black text-white">
              DEVELOPER
            </h3>

            <div className="mt-3 w-24 h-0.5 bg-linear-to-r from-purple-500 to-cyan-500 mx-auto rounded-full" />

          </motion.div>

        </div>

      </div>
</div>
    </section>
    
  );
}