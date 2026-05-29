"use client";

import { motion } from "framer-motion";
import { projects } from "@/app/data/projects";

export default function Projects() {
  return (
    <section className="relative z-[2] pt-44 pb-32 px-6 overflow-hidden bg-black">

      <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-cyan-500/10 blur-[180px] rounded-full" />

      <div className="absolute bottom-[5%] right-[5%] w-[500px] h-[500px] bg-purple-500/10 blur-[180px] rounded-full" />

      <div className="relative z-[2] max-w-[1380px] mx-auto">

        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          viewport={{ once: true }}
          className="mb-28 text-center"
        >

          <p className="uppercase tracking-[0.6em] text-zinc-500 text-xs mb-5">
            Selected Projects
          </p>

          <h2
            className="
              text-5xl
              md:text-6xl
              font-black
              leading-[0.9]
              bg-gradient-to-r
              from-white
              via-zinc-300
              to-zinc-600
              bg-clip-text
              text-transparent
            "
          >
            Cinematic Work
          </h2>

        </motion.div>

        <div className="space-y-28">

          {projects.map((project) => (

            <motion.div
              key={project.id}
              initial={{
                opacity: 0,
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              className="
                grid
                lg:grid-cols-[460px_70px_1fr]
                gap-8
                items-center
              "
            >

              <motion.div
                whileHover={{
                  y: -5,
                }}
                transition={{
                  duration: 0.5,
                }}
                className="
                  relative
                  group
                  h-[420px]
                  rounded-[26px]
                  overflow-hidden
                  border
                  border-white/10
                  bg-white/[0.03]
                  shadow-[0_0_60px_rgba(0,255,255,0.05)]
                  p-3
                "
              >

                <div className="relative w-full h-full overflow-hidden rounded-[22px]">

                  <motion.img
                    src={project.image}
                    alt={project.title}
                    whileHover={{
                      scale: 1.02,
                    }}
                    transition={{
                      duration: 1.2,
                    }}
                    className="w-full h-full object-cover"
                  />

                  <div
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-black/85
                      via-black/20
                      to-transparent
                    "
                  />

                  <div
                    className="
                      absolute
                      top-5
                      left-5
                      text-5xl
                      font-black
                      text-white/20
                    "
                  >
                    0{project.id}
                  </div>

                  <div className="absolute bottom-5 right-5 z-20">

                    <motion.a
                      whileHover={{
                        scale: 1.05,
                      }}
                      href="#"
                      target="_blank"
                      className="
                        flex
                        items-center
                        justify-center
                        w-12
                        h-12
                        rounded-full
                        border
                        border-cyan-400/50
                        bg-black/40
                        backdrop-blur-xl
                        text-white
                        text-lg
                        hover:border-cyan-400
                        transition-all
                        duration-300
                      "
                    >
                      ↗
                    </motion.a>

                    <p className="
                      text-[9px]
                      tracking-[0.22em]
                      uppercase
                      text-white
                      mt-2
                      text-center
                    ">
                      View Demo
                    </p>

                  </div>

                </div>

              </motion.div>

             <div className="hidden lg:flex items-center justify-center h-full relative">

  <motion.div
    initial={{
      opacity: 0,
      scale: 0.5,
    }}
    whileInView={{
      opacity: 1,
      scale: [1, 1.5, 1],
    }}
    transition={{
      duration: 1.5,
      ease: "easeInOut",
    }}
    viewport={{
      once: false,
      amount: 0.6,
    }}
    className="relative flex items-center justify-center h-[260px]"
  >

    <div className="w-[1px] h-full bg-white/10 absolute" />

    <motion.div
      animate={{
        y: [-110, 110, -110],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="
        absolute
        left-1/2
        -translate-x-1/2
        w-3
        h-3
        rounded-full
        bg-cyan-400
        shadow-[0_0_55px_18px_rgba(34,211,238,1)]
      "
    />

  </motion.div>

</div>

              <motion.div
                initial={{
                  opacity: 0,
                  x: 50,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 1,
                }}
                viewport={{ once: true }}
                className="flex flex-col justify-center"
              >

                <p
                  className="
                    uppercase
                    tracking-[0.5em]
                    text-cyan-400
                    text-xs
                    mb-4
                  "
                >
                  Project 0{project.id}
                </p>

                <h2
                  className="
                    text-4xl
                    md:text-5xl
                    font-black
                    leading-[1]
                    text-white
                    mb-5
                    max-w-[580px]
                  "
                >
                  {project.title}
                </h2>

                <motion.div
                  initial={{
                    width: 0,
                  }}
                  whileInView={{
                    width: "130px",
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.2,
                  }}
                  viewport={{ once: true }}
                  className="
                    h-[4px]
                    rounded-full
                    bg-gradient-to-r
                    from-cyan-400
                    via-blue-500
                    to-purple-500
                    mb-7
                  "
                />

                <p
                  className="
                    text-zinc-400
                    text-[15px]
                    leading-[1.9]
                    max-w-[620px]
                    mb-8
                  "
                >
                  {project.description}
                </p>

                <div className="mb-8">

                  <p
                    className="
                      uppercase
                      tracking-[0.4em]
                      text-zinc-500
                      text-xs
                      mb-4
                    "
                  >
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-3">

                    {project.tech.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{
                          y: -2,
                          scale: 1.03,
                        }}
                        className="
                          px-4
                          py-2
                          rounded-full
                          text-[12px]
                          border
                          border-cyan-400/20
                          bg-gradient-to-r
                          from-cyan-500/10
                          to-purple-500/10
                          backdrop-blur-xl
                          text-cyan-200
                          shadow-[0_0_20px_rgba(34,211,238,0.08)]
                        "
                      >
                        {tech}
                      </motion.span>
                    ))}

                  </div>

                </div>

                <div className="grid grid-cols-2 gap-12 mb-8">

                  <div>

                    <p className="
                      text-zinc-500
                      text-xs
                      uppercase
                      tracking-[0.3em]
                      mb-2
                    ">
                      Year
                    </p>

                    <h4 className="text-white text-lg font-bold">
                      {project.year}
                    </h4>

                  </div>

                  <div>

                    <p className="
                      text-zinc-500
                      text-xs
                      uppercase
                      tracking-[0.3em]
                      mb-2
                    ">
                      Category
                    </p>

                    <h4 className="text-white text-base font-semibold leading-tight">
                      {project.category}
                    </h4>

                  </div>

                </div>

                <motion.a
                  whileHover={{
                    scale: 1.03,
                  }}
                  href="#"
                  target="_blank"
                  className="
                    w-fit
                    flex
                    items-center
                    gap-3
                    px-7
                    py-4
                    rounded-full
                    border
                    border-cyan-400/30
                    bg-black/40
                    backdrop-blur-xl
                    text-white
                    text-sm
                    uppercase
                    tracking-[0.18em]
                    hover:border-cyan-400
                    transition-all
                    duration-300
                    shadow-[0_0_40px_rgba(34,211,238,0.08)]
                  "
                >

                  <span className="text-lg">↗</span>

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