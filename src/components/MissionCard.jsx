import { motion } from 'framer-motion'
import { useState } from 'react'

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
    },
  }),
}

export default function MissionCard({ project, index, onSelect }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      custom={index}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => onSelect(project)}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center cursor-pointer"
    >
      {/* Left side - Content */}
      <motion.div
        className="glassmorphism p-8 rounded-2xl border-2 border-dojo-purple border-opacity-30 hover:border-dojo-cyan transition-all"
        animate={{ borderColor: isHovered ? 'rgba(6, 182, 212, 0.5)' : 'rgba(124, 58, 237, 0.3)' }}
      >
        <motion.div className="flex items-center gap-3 mb-4">
          <div className="w-2 h-2 bg-dojo-pink rounded-full"></div>
          <span className="text-dojo-cyan font-display text-sm">MISSION {project.id.toString().padStart(2, '0')}</span>
        </motion.div>

        <h3 className="text-4xl md:text-5xl font-bold font-display text-dojo-purple mb-4">
          {project.title}
        </h3>

        <p className="text-dojo-cyan mb-4">{project.role}</p>

        <p className="text-dojo-text opacity-80 mb-6">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="mb-6">
          <p className="text-dojo-cyan text-sm font-display mb-2">TECH STACK</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-dojo-purple bg-opacity-20 border border-dojo-purple border-opacity-50 rounded-full text-sm text-dojo-text"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation()
              onSelect(project)
            }}
            className="px-6 py-2 bg-dojo-purple text-white rounded-lg font-display hover:shadow-glow-purple transition-all"
          >
            View Case Study
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation()
              window.open(project.github, '_blank')
            }}
            className="px-6 py-2 bg-transparent border border-dojo-cyan text-dojo-cyan rounded-lg font-display hover:shadow-glow-cyan transition-all"
          >
            View Code
          </motion.button>
        </div>
      </motion.div>

      {/* Right side - Preview Container */}
      <motion.div
        className="glassmorphism p-8 rounded-2xl border-2 border-dojo-cyan border-opacity-30 aspect-video flex items-center justify-center relative overflow-hidden"
        animate={{
          boxShadow: isHovered
            ? '0 0 40px rgba(6, 182, 212, 0.6)'
            : '0 0 20px rgba(124, 58, 237, 0.3)',
        }}
      >
        <motion.div
          animate={{ y: isHovered ? -10 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 bg-gradient-to-br from-dojo-purple to-dojo-cyan opacity-10"
        ></motion.div>
        
        <motion.div
          animate={{ rotate: isHovered ? 5 : 0 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 text-center"
        >
          <div className="text-6xl mb-4">🎨</div>
          <p className="text-dojo-cyan font-display">{project.title}</p>
          <p className="text-dojo-text text-sm opacity-60">Click to expand</p>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
