"use client";

import { motion } from "framer-motion";

interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    tech: string[];
    image: string;
  };
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.03] backdrop-blur-xl"
    >

      {/* Image */}
      <div className="relative h-[500px] overflow-hidden">

        <motion.img
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 1 }}
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 p-10">

        <h3 className="text-4xl font-bold text-white mb-4">
          {project.title}
        </h3>

        <p className="text-zinc-300 max-w-xl leading-relaxed mb-6">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3">

          {project.tech.map((item) => (
            <span
              key={item}
              className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm text-zinc-300"
            >
              {item}
            </span>
          ))}

        </div>

      </div>

    </motion.div>
  );
}