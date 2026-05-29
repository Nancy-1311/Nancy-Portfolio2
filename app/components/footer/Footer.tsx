"use client";

import { GiftIcon, LinkIcon, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 py-16 px-6">

      {/* Glow */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[400px] h-[200px] bg-cyan-500/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >

          {/* Logo */}
          <h2 className="text-4xl font-black bg-gradient-to-r from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent mb-3">
            NANCY
          </h2>

          <p className="text-zinc-500 mb-10">
            Full Stack Developer
          </p>

          {/* Socials */}
          <div className="flex justify-center gap-5 mb-10">

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
            >
              <GiftIcon size={18} />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
            >
              <LinkIcon size={18} />
            </a>

            <a
              href="mailto:yourmail@gmail.com"
              className="w-12 h-12 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
            >
              <Mail size={18} />
            </a>

          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white/10 mb-8" />

          {/* Copyright */}
          <p className="text-zinc-600 text-sm">
            © 2026 Nancy. All Rights Reserved.
          </p>

        </motion.div>

      </div>
    </footer>
  );
}