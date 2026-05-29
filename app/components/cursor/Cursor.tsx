"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Cursor() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener(
        "mousemove",
        moveCursor
      );
    };
  }, []);

  return (
    <>
      {/* Small Dot */}
      <motion.div
        animate={{
          x: position.x - 4,
          y: position.y - 4,
        }}
        transition={{
          type: "spring",
          stiffness: 800,
          damping: 35,
        }}
        className="
          hidden md:block
          fixed
          top-0
          left-0
          w-2
          h-2
          rounded-full
          bg-cyan-400
          z-[9999]
          pointer-events-none
        "
      />

      {/* Glow */}
      <motion.div
        animate={{
          x: position.x - 100,
          y: position.y - 100,
        }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 20,
        }}
        className="
          hidden md:block
          fixed
          top-0
          left-0
          w-[200px]
          h-[200px]
          rounded-full
          bg-cyan-500/10
          blur-[80px]
          z-[9998]
          pointer-events-none
        "
      />
    </>
  );
}