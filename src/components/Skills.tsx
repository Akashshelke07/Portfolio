import { motion } from "framer-motion"
import { CORE_CONCEPTS } from "../data/coreConcepts"

export function Skills() {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">What I Bring</h2>
          <div className="h-1 w-20 bg-black mx-auto rounded-full" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto"
        >
          {CORE_CONCEPTS.map((item) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl border border-border/50 bg-card/60 backdrop-blur-sm shadow-sm hover:shadow-xl hover:border-black/20 transition-all duration-300 p-6 flex flex-col items-center text-center gap-4"
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${item.cardIconBgClass} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-8 h-8 ${item.iconColorClass}`} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
