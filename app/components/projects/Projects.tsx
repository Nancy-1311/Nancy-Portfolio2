"use client";

import { motion, useInView } from "framer-motion";
import { projects } from "@/app/data/projects";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      className="relative z-[2] section-padding overflow-hidden bg-background"
    >
      {/* Background Glows */}
      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-cyan-500/10 blur-[180px] rounded-full"
      />

      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[5%] right-[5%] w-[500px] h-[500px] bg-purple-500/10 blur-[180px] rounded-full"
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div ref={containerRef} className="relative z-[2] max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20 md:mb-28 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="uppercase tracking-[0.5em] text-cyan-400 text-xs mb-5 flex items-center justify-center gap-3"
          >
            <span className="w-8 h-[1px] bg-cyan-400" />
            Selected Projects
            <span className="w-8 h-[1px] bg-cyan-400" />
          </motion.p>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] gradient-text">
            Cinematic Work
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-24 md:space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.215, 0.61, 0.355, 1],
              }}
              viewport={{ once: true, margin: "-50px" }}
              className={`grid lg:grid-cols-[1fr_80px_1fr] gap-8 lg:gap-0 items-center ${
                index % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              {/* Project Image */}
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ duration: 0.5 }}
                className={`relative group ${index % 2 === 1 ? "lg:order-3" : ""}`}
              >
                <div className="relative h-[400px] md:h-[480px] rounded-[24px] overflow-hidden border border-white/10 bg-zinc-900/50 p-3 hover-glow">
                  <div className="relative w-full h-full overflow-hidden rounded-[20px]">
                    {/* Image */}
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.8 }}
                      className="w-full h-full object-cover"
                    />

                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                    {/* Project Number */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="absolute top-5 left-5 text-6xl font-black text-white/10"
                    >
                      0{project.id}
                    </motion.div>

                    {/* View Button */}
                    <div className="absolute bottom-5 right-5 z-20">
                      <motion.a
                        whileHover={{ scale: 1.1, rotate: 45 }}
                        whileTap={{ scale: 0.95 }}
                        href="#"
                        target="_blank"
                        className="flex items-center justify-center w-14 h-14 rounded-full border border-cyan-400/50 bg-black/60 backdrop-blur-xl text-white text-lg transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400/20"
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </motion.a>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400 mt-2 text-center">
                        View
                      </p>
                    </div>
                  </div>

                  {/* Card Shine Effect */}
                  <div className="absolute inset-0 rounded-[24px] overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Center Connector */}
              <div className={`hidden lg:flex items-center justify-center h-full relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="relative flex items-center justify-center h-[300px]"
                >
                  {/* Vertical Line */}
                  <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/20 to-transparent" />

                  {/* Animated Dot */}
                  <motion.div
                    animate={{
                      y: [-120, 120, -120],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute w-3 h-3 rounded-full bg-cyan-400"
                    style={{
                      boxShadow: "0 0 20px 8px rgba(34, 211, 238, 0.6)",
                    }}
                  />
                </motion.div>
              </div>

              {/* Project Info */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 1 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className={`flex flex-col justify-center ${index % 2 === 1 ? "lg:order-1 lg:text-right lg:items-end" : ""}`}
              >
                <p className="uppercase tracking-[0.5em] text-cyan-400 text-xs mb-4">
                  Project 0{project.id}
                </p>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black leading-[1.1] text-white mb-5">
                  {project.title}
                </h2>

                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                  className={`h-[3px] w-[120px] rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 mb-6 ${
                    index % 2 === 1 ? "origin-right" : "origin-left"
                  }`}
                />

                <p className="text-zinc-400 text-base leading-relaxed max-w-[550px] mb-8">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-8">
                  <p className="uppercase tracking-[0.4em] text-zinc-500 text-xs mb-4">
                    Technologies
                  </p>
                  <div className={`flex flex-wrap gap-2 ${index % 2 === 1 ? "lg:justify-end" : ""}`}>
                    {project.tech.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ y: -3, scale: 1.02 }}
                        className="px-4 py-2 rounded-full text-xs border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-xl text-cyan-200 transition-all duration-300 hover:border-cyan-400/50"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Metadata */}
                <div className={`flex gap-10 mb-8 ${index % 2 === 1 ? "lg:justify-end" : ""}`}>
                  <div>
                    <p className="text-zinc-500 text-xs uppercase tracking-[0.3em] mb-2">
                      Year
                    </p>
                    <h4 className="text-white text-lg font-bold">{project.year}</h4>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs uppercase tracking-[0.3em] mb-2">
                      Category
                    </p>
                    <h4 className="text-white text-base font-semibold">{project.category}</h4>
                  </div>
                </div>

                {/* CTA Button */}
                <motion.a
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="#"
                  target="_blank"
                  className="w-fit flex items-center gap-3 px-7 py-4 rounded-full border border-cyan-400/30 bg-black/40 backdrop-blur-xl text-white text-sm uppercase tracking-[0.15em] transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  View Demo
                </motion.a>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
