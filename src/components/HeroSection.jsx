import { motion } from 'framer-motion'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
}

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background glow effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-dojo-purple rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-dojo-cyan rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6 max-w-4xl"
      >
        <motion.div variants={textVariants} className="mb-6">
          <div className="text-6xl md:text-7xl font-bold font-display text-dojo-purple mb-4">
            SYSTEM BOOT
          </div>
        </motion.div>

        <motion.h1
          variants={textVariants}
          className="text-5xl md:text-6xl font-bold font-display text-dojo-text mb-4"
        >
          Sadiq Ridwan
        </motion.h1>

        <motion.p
          variants={textVariants}
          className="text-2xl md:text-3xl text-dojo-cyan font-display mb-8"
        >
          UI/UX Designer & MERN Stack Developer
        </motion.p>

        <motion.p
          variants={textVariants}
          className="text-lg text-dojo-text opacity-80 mb-12 max-w-2xl mx-auto"
        >
          Crafting immersive digital experiences with cutting-edge technology and meticulous design.
        </motion.p>

        <motion.button
          variants={textVariants}
          whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(124, 58, 237, 1)' }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 bg-dojo-purple text-white font-display text-lg rounded-lg shadow-glow-purple hover:shadow-glow-purple transition-all border border-dojo-purple"
        >
          → ENTER DOJO
        </motion.button>

        <motion.div
          variants={textVariants}
          className="mt-16 flex justify-center gap-6"
        >
          <a href="#" className="text-dojo-cyan hover:text-dojo-pink transition-colors">
            GitHub
          </a>
          <a href="#" className="text-dojo-cyan hover:text-dojo-pink transition-colors">
            LinkedIn
          </a>
          <a href="#" className="text-dojo-cyan hover:text-dojo-pink transition-colors">
            Email
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
