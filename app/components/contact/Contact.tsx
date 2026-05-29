"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const contactInfo = [
  {
    icon: <Mail className="w-6 h-6" />,
    label: "Email",
    value: "yourmail@gmail.com",
    href: "mailto:yourmail@gmail.com",
  },
  {
    icon: <Phone className="w-6 h-6" />,
    label: "Phone",
    value: "+91 XXXXX XXXXX",
    href: "tel:+91XXXXXXXXXX",
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    label: "Location",
    value: "India",
    href: null,
  },
];

const availability = [
  "Full Stack Development",
  "Freelance Projects",
  "Collaborations",
];

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="contact"
      className="relative section-padding overflow-hidden"
    >
      {/* Background Glow */}
      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-20 w-[400px] h-[400px] bg-cyan-500/10 blur-[160px] rounded-full"
      />

      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 right-20 w-[400px] h-[400px] bg-purple-500/10 blur-[160px] rounded-full"
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div ref={containerRef} className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="uppercase tracking-[0.5em] text-cyan-400 text-sm mb-5 flex items-center justify-center gap-3"
          >
            <span className="w-8 h-[1px] bg-cyan-400" />
            Contact
            <span className="w-8 h-[1px] bg-cyan-400" />
          </motion.p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black gradient-text mb-6">
            {"Let's Work Together"}
          </h2>

          <p className="max-w-2xl mx-auto text-zinc-400 text-lg">
            Have an idea, project, or opportunity?
            <br className="hidden sm:block" />
            {"Let's create something exceptional."}
          </p>
        </motion.div>

        {/* Availability Pills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16 md:mb-20"
        >
          {availability.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
              whileHover={{ y: -3, scale: 1.02 }}
              className="px-6 py-3 md:px-8 md:py-4 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-xl text-white text-sm md:text-base font-medium hover:border-cyan-400/30 transition-all duration-300"
            >
              {item}
            </motion.div>
          ))}
        </motion.div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-8 lg:gap-10">
          {/* Left Cards */}
          <div className="space-y-5 md:space-y-6">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              >
                <motion.a
                  href={info.href || undefined}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                  className={`block p-8 md:p-10 rounded-[24px] glass hover-glow group ${
                    info.href ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  {/* Card Shine */}
                  <div className="absolute inset-0 rounded-[24px] overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>
                  </div>

                  <div className="relative flex items-start gap-5">
                    <div className="p-3 rounded-xl bg-cyan-400/10 text-cyan-400 group-hover:bg-cyan-400/20 transition-colors duration-300">
                      {info.icon}
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                        {info.label}
                      </h3>
                      <p className="text-zinc-400 group-hover:text-zinc-300 transition-colors duration-300">
                        {info.value}
                      </p>
                    </div>
                  </div>
                </motion.a>
              </motion.div>
            ))}
          </div>

          {/* Right CTA */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[28px] glass p-10 md:p-12 h-full flex flex-col justify-center hover-glow">
              {/* Inner Glows */}
              <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/10 blur-[100px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/10 blur-[100px] pointer-events-none" />

              <div className="relative z-10">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm mb-6"
                >
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  Available For Work
                </motion.div>

                <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
                  {"Let's Build"}
                  <br />
                  <span className="gradient-text">Something Amazing.</span>
                </h3>

                <p className="text-zinc-400 text-base md:text-lg leading-relaxed mb-10 max-w-xl">
                  {"Whether it's a startup idea, a freelance project, or a full-scale product, I'm always excited to work on meaningful digital experiences."}
                </p>

                <div className="flex flex-wrap gap-4">
                  <motion.a
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    href="mailto:yourmail@gmail.com"
                    className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-semibold overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Email Me</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="absolute inset-0 flex items-center justify-center gap-3 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <Send className="w-4 h-4" />
                      Email Me
                    </span>
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    href="https://github.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-6 py-4 rounded-full border border-white/10 bg-white/[0.02] hover:border-cyan-400/40 transition-all duration-300"
                  >
                    <FaGithub className="w-5 h-5" />
                    <span className="text-white">GitHub</span>
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    href="https://linkedin.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-6 py-4 rounded-full border border-white/10 bg-white/[0.02] hover:border-cyan-400/40 transition-all duration-300"
                  >
                    <FaLinkedinIn className="w-5 h-5" />
                    <span className="text-white">LinkedIn</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
