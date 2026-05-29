"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("Home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const { scrollY } = useScroll();

  // Track scroll direction
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    
    if (latest > 100) {
      setIsScrolled(true);
      // Hide on scroll down, show on scroll up
      if (latest > previous && latest > 200) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
    } else {
      setIsScrolled(false);
      setIsHidden(false);
    }
  });

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            const capitalizedId = sectionId.charAt(0).toUpperCase() + sectionId.slice(1);
            setActiveSection(capitalizedId);
          }
        });
      },
      {
        threshold: 0.4,
        rootMargin: "-10% 0px -10% 0px",
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -100 }}
      animate={{
        opacity: 1,
        y: isHidden ? -100 : 0,
      }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
    >
      <motion.div
        animate={{
          backgroundColor: isScrolled ? "rgba(0, 0, 0, 0.8)" : "rgba(255, 255, 255, 0.03)",
          backdropFilter: isScrolled ? "blur(20px)" : "blur(12px)",
        }}
        transition={{ duration: 0.3 }}
        className="relative flex items-center gap-6 lg:gap-10 px-6 lg:px-10 py-4 lg:py-5 rounded-full border border-white/10 overflow-hidden"
        style={{
          boxShadow: "0 0 40px rgba(0, 0, 0, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.02)",
        }}
      >
        {/* Gradient Glow Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5 pointer-events-none" />

        {/* Logo */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative text-white text-base lg:text-lg tracking-[0.3em] font-bold"
        >
          <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            NANCY
          </span>
        </motion.a>

        {/* Nav Links */}
        <div className="relative hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full ${
                activeSection === item.label
                  ? "text-cyan-400"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item.label}

              {/* Active Background */}
              {activeSection === item.label && (
                <motion.div
                  layoutId="active-nav-bg"
                  className="absolute inset-0 rounded-full bg-cyan-400/10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}

              {/* Active Indicator */}
              {activeSection === item.label && (
                <motion.div
                  layoutId="active-nav-indicator"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400"
                  style={{ boxShadow: "0 0 10px rgba(34, 211, 238, 0.8)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
        >
          <span className="w-5 h-0.5 bg-white rounded-full" />
          <span className="w-4 h-0.5 bg-white rounded-full" />
        </motion.button>
      </motion.div>
    </motion.nav>
  );
}
