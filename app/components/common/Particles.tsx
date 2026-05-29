"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Particle {
  id: number;
  size: number;
  left: number;
  duration: number;
  delay: number;
  opacity: number;
  type: "dot" | "glow" | "star";
}

interface AmbientParticle {
  id: number;
  left: number;
  top: number;
  duration: number;
  delay: number;
}

export default function Particles() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [ambientParticles, setAmbientParticles] = useState<AmbientParticle[]>([]);

  useEffect(() => {
    const types: ("dot" | "glow" | "star")[] = ["dot", "glow", "star"];
    
    const generatedParticles = Array.from({ length: 40 }).map((_, index) => ({
      id: index,
      size: Math.random() * 3 + 1,
      left: Math.random() * 100,
      duration: Math.random() * 15 + 12,
      delay: Math.random() * 8,
      opacity: Math.random() * 0.4 + 0.2,
      type: types[Math.floor(Math.random() * types.length)],
    }));

    const generatedAmbientParticles = Array.from({ length: 20 }).map((_, index) => ({
      id: index,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2,
    }));

    setParticles(generatedParticles);
    setAmbientParticles(generatedAmbientParticles);
  }, []);

  const getParticleStyle = useMemo(() => {
    return (particle: Particle) => {
      const baseStyle = {
        width: `${particle.size}px`,
        height: `${particle.size}px`,
        left: `${particle.left}%`,
      };

      switch (particle.type) {
        case "glow":
          return {
            ...baseStyle,
            boxShadow: `0 0 ${particle.size * 3}px rgba(34, 211, 238, 0.6)`,
            background: "rgba(34, 211, 238, 0.8)",
          };
        case "star":
          return {
            ...baseStyle,
            boxShadow: `0 0 ${particle.size * 2}px rgba(168, 85, 247, 0.5)`,
            background: "rgba(168, 85, 247, 0.7)",
          };
        default:
          return {
            ...baseStyle,
            background: "rgba(255, 255, 255, 0.6)",
          };
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{
            y: "110vh",
            opacity: 0,
            scale: 0,
          }}
          animate={{
            y: "-10vh",
            opacity: [0, particle.opacity, particle.opacity * 0.8, 0],
            scale: [0.5, 1, 1.2, 0.8],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute rounded-full"
          style={getParticleStyle(particle)}
        />
      ))}

      {/* Static ambient particles */}
      {ambientParticles.map((particle) => (
        <motion.div
          key={`ambient-${particle.id}`}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
          }}
          className="absolute w-1 h-1 rounded-full bg-cyan-400/30"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
          }}
        />
      ))}
    </div>
  );
}
