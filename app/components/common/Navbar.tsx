"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const navItems = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Journey",
  "Contact",
];

export default function Navbar() {
  const [activeSection, setActiveSection] =
    useState("Home");

  useEffect(() => {
    const sections =
      document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(
              entry.target.id.charAt(0).toUpperCase() +
                entry.target.id.slice(1)
            );
          }
        });
      },
      {
        threshold: 0.4,
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{
        opacity: 0,
        y: -100,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 1,
      }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="relative flex items-center gap-10 px-10 py-5 rounded-full border border-white/10 bg-white/3 backdrop-blur-2xl shadow-[0_0_60px_rgba(255,255,255,0.05)] overflow-hidden">

        {/* Glow */}
        <div className="absolute inset-0 bg-linear-to-r from-purple-500/10 via-transparent to-cyan-500/10 pointer-events-none" />

        {/* Logo */}
        <motion.a
          href="#home"
          whileHover={{
            scale: 1.05,
          }}
          className="relative text-white text-lg tracking-[0.4em] font-bold"
        >
          NANCY
        </motion.a>

        {/* Nav Links */}
        <div className="relative hidden md:flex items-center gap-8">

          {navItems.map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{
                y: -2,
              }}
              transition={{
                duration: 0.2,
              }}
              className={`relative text-sm transition duration-300 ${
                activeSection === item
                  ? "text-cyan-400"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item}

              {activeSection === item && (
                <motion.div
                  layoutId="active-nav"
                  className="
                    absolute
                    -bottom-2
                    left-0
                    right-0
                    h-[2px]
                    rounded-full
                    bg-cyan-400
                    shadow-[0_0_12px_#22d3ee]
                  "
                />
              )}
            </motion.a>
          ))}

        </div>

      </div>
    </motion.nav>
  );
}