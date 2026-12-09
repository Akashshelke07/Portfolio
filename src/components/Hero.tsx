import { motion } from "framer-motion"

import profilePhoto from "../profile-photo.jpeg"
import Typewriter from "typewriter-effect"


import { ArrowUpRight } from "lucide-react"
import { CORE_CONCEPTS } from "../data/coreConcepts"

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center pt-8 pb-16 relative overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)]">
      {/* Background Elements Extracted */}


      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center gap-6">
          {/* Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative flex flex-col justify-center items-center"
          >
            <div className="relative">
              {/* Decorative Glow */}
              <div className="absolute -inset-4 bg-black rounded-full blur-3xl opacity-20" />

              <img
                src={profilePhoto}
                alt="Akash Shelke"
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-80 lg:h-80 rounded-full object-cover border-4 border-white/20 shadow-2xl"
              />
            </div>
            <div className="mt-4 w-full max-w-64 sm:max-w-80 lg:max-w-80 flex flex-col items-center text-center">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-black">
                Akash Shelke Patil
              </h1>
              <h2 className="mt-1 text-2xl md:text-3xl font-bold tracking-wide text-sky-700">
                <Typewriter
                  options={{
                    strings: [
                      'AI Engineer',
                      'Educator',
                      'Finance Enthusiast'
                    ],
                    autoStart: true,
                    loop: true,
                  }}
                />
              </h2>
              <a
                href="mailto:akashshelke594@gmail.com"
                className="group mt-2 inline-flex items-center gap-1 text-sm md:text-base font-medium text-neutral-700 hover:text-sky-700 transition-colors duration-200 whitespace-nowrap"
              >
                <span className="underline-offset-4 group-hover:underline">akashshelke594@gmail.com</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-sky-700 stroke-[2.25] translate-y-[0.5px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4 text-center max-w-6xl mx-auto"
          >

            {/* Summary */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl max-w-4xl mx-auto leading-snug font-semibold text-foreground"
            >
              AI Engineer with a strong foundation in finance and mathematics, focused on system architecture, complex problem-solving, and engineering scalable solutions. I also teach, write, and share insights on deep tech, AI, and technical solution architecture.
            </motion.p>

            {/* Tagline Badges */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl mx-auto leading-relaxed font-extrabold pt-3 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-800 drop-shadow-sm italic"
            >
              "Driving innovation through AI engineering, system design, and architecture to solve complex real-world challenges."
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="text-lg md:text-xl text-black mx-auto leading-relaxed font-bold flex flex-wrap items-center justify-center gap-x-2 gap-y-3 pt-2"
            >
              {CORE_CONCEPTS.map((concept) => {
                const Icon = concept.icon
                return (
                  <span
                    key={concept.title}
                    className={`group inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-full border ${concept.pillBorderClass} shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-sm align-middle whitespace-nowrap`}
                  >
                    <span
                      className={`flex items-center justify-center w-6 h-6 rounded-full ${concept.pillIconBgClass} group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`w-4 h-4 ${concept.iconColorClass}`} aria-hidden="true" />
                    </span>
                    {concept.title}
                  </span>
                )
              })}
            </motion.div>


          </motion.div>
        </div>
      </div>

      {/* Futuristic Grid Overlay Extracted */}
    </section>
  )
}
