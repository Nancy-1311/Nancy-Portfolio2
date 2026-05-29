"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  GiftIcon,
  LinkIcon,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-36 px-6 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-[350px] h-[350px] bg-cyan-500/10 blur-[140px] rounded-full" />
      <div className="absolute bottom-20 right-20 w-[350px] h-[350px] bg-purple-500/10 blur-[140px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="uppercase tracking-[0.5em] text-zinc-500 text-sm mb-5">
            Contact
          </p>

          <h2 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent mb-6">
            Let's Work Together
          </h2>

          <p className="max-w-2xl mx-auto text-zinc-400 text-lg">
            Have an idea, project, or opportunity?
            Let's create something exceptional.
          </p>
        </motion.div>

        {/* Availability Pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">

          {[
            "Full Stack Development",
            "Freelance Projects",
            "Collaborations",
          ].map((item) => (
            <div
              key={item}
              className="px-8 py-4 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl text-white font-medium hover:border-cyan-400/30 transition-all duration-300"
            >
              {item}
            </div>
          ))}

        </div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10">

          {/* Left Cards */}
          <div className="space-y-6">

            <motion.div
              whileHover={{ y: -6 }}
              className="p-10 min-h-[200px] rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-xl hover:border-cyan-400/30 hover:shadow-[0_0_40px_rgba(0,255,255,0.12)] transition-all duration-500"
            >
              <Mail
                size={34}
                className="text-cyan-400 mb-6"
              />

              <h3 className="text-lg font-bold text-white mb-3">
                Email
              </h3>

              <p className="text-zinc-400">
                yourmail@gmail.com
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -6 }}
              className="p-10 min-h-[200px] rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-xl hover:border-cyan-400/30 hover:shadow-[0_0_40px_rgba(0,255,255,0.12)] transition-all duration-500"
            >
              <Phone
                size={34}
                className="text-cyan-400 mb-6"
              />

              <h3 className="text-lg font-bold text-white mb-3">
                Phone
              </h3>

              <p className="text-zinc-400">
                +91 XXXXX XXXXX
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -6 }}
              className="p-10 min-h-[200px] rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-xl hover:border-cyan-400/30 hover:shadow-[0_0_40px_rgba(0,255,255,0.12)] transition-all duration-500"
            >
              <MapPin
                size={34}
                className="text-cyan-400 mb-6"
              />

              <h3 className="text-lg font-bold text-white mb-3">
                Location
              </h3>

              <p className="text-zinc-400">
                India
              </p>
            </motion.div>

          </div>

          {/* Right CTA */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-12 flex flex-col justify-center"
          >

            <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/10 blur-[120px]" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/10 blur-[120px]" />

            <p className="uppercase tracking-[0.4em] text-zinc-500 text-sm mb-6">
              Available For Work
            </p>

            <h3 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              Let's Build Something Amazing.
            </h3>

            <p className="text-zinc-400 text-lg leading-relaxed mb-10 max-w-xl">
              Whether it's a startup idea, a freelance project,
              or a full-scale product, I'm always excited to work
              on meaningful digital experiences.
            </p>

            <div className="flex flex-wrap gap-4">

              <a
                href="mailto:yourmail@gmail.com"
                className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition-all duration-300"
              >
                Email Me
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full border border-white/10 bg-white/[0.03] flex items-center gap-3 hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300"
              >
                <GiftIcon size={18} />
                GitHub
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full border border-white/10 bg-white/[0.03] flex items-center gap-3 hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300"
              >
                <LinkIcon size={18} />
                LinkedIn
              </a>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}