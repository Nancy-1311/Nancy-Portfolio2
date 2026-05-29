"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setPosition({ x: e.clientX, y: e.clientY });
    
    const target = e.target as HTMLElement;
    const isClickable =
      target.tagName === "A" ||
      target.tagName === "BUTTON" ||
      target.closest("a") ||
      target.closest("button") ||
      target.style.cursor === "pointer" ||
      window.getComputedStyle(target).cursor === "pointer";
    
    setIsPointer(!!isClickable);
  }, []);

  useEffect(() => {
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Set initial visibility
    setIsVisible(true);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove]);

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Main Cursor Dot */}
          <motion.div
            animate={{
              x: position.x - 5,
              y: position.y - 5,
              scale: isClicking ? 0.8 : isPointer ? 1.5 : 1,
            }}
            transition={{
              type: "spring",
              stiffness: 800,
              damping: 35,
              mass: 0.5,
            }}
            className="hidden md:block fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-cyan-400 z-[9999] pointer-events-none mix-blend-difference"
            style={{
              boxShadow: isPointer
                ? "0 0 20px rgba(34, 211, 238, 0.8), 0 0 40px rgba(34, 211, 238, 0.4)"
                : "0 0 10px rgba(34, 211, 238, 0.6)",
            }}
          />

          {/* Cursor Ring */}
          <motion.div
            animate={{
              x: position.x - 20,
              y: position.y - 20,
              scale: isClicking ? 0.6 : isPointer ? 1.8 : 1,
              opacity: isPointer ? 0.8 : 0.4,
            }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 25,
              mass: 0.8,
            }}
            className="hidden md:block fixed top-0 left-0 w-10 h-10 rounded-full border border-cyan-400/50 z-[9998] pointer-events-none"
            style={{
              boxShadow: isPointer ? "0 0 30px rgba(34, 211, 238, 0.3)" : "none",
            }}
          />

          {/* Cursor Glow Trail */}
          <motion.div
            animate={{
              x: position.x - 100,
              y: position.y - 100,
              scale: isPointer ? 1.2 : 1,
            }}
            transition={{
              type: "spring",
              stiffness: 50,
              damping: 20,
              mass: 1,
            }}
            className="hidden md:block fixed top-0 left-0 w-[200px] h-[200px] rounded-full z-[9997] pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${
                isPointer
                  ? "rgba(34, 211, 238, 0.15)"
                  : "rgba(34, 211, 238, 0.08)"
              } 0%, transparent 70%)`,
            }}
          />
        </>
      )}
    </AnimatePresence>
  );
}
