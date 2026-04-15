import { motion, AnimatePresence } from 'framer-motion'

export default function FullscreenModal({ project, onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black bg-opacity-75 backdrop-blur-sm flex items-center justify-center"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="glassmorphism border-2 border-dojo-cyan border-opacity-50 rounded-2xl p-12 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
        >
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-5xl font-bold font-display text-dojo-purple mb-2">
                {project.title}
              </h2>
              <p className="text-dojo-cyan">{project.role}</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="text-3xl text-dojo-pink hover:text-dojo-cyan transition-colors"
            >
              ✕
            </motion.button>
          </div>

          {/* Case Study Content */}
          <div className="space-y-8">
            {/* Problem */}
            <div>
              <h3 className="text-2xl font-bold font-display text-dojo-cyan mb-4">
                THE PROBLEM
              </h3>
              <p className="text-dojo-text opacity-80">
                {project.problem}
              </p>
            </div>

            {/* Solution */}
            <div>
              <h3 className="text-2xl font-bold font-display text-dojo-cyan mb-4">
                THE SOLUTION
              </h3>
              <p className="text-dojo-text opacity-80">
                {project.solution}
              </p>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="text-2xl font-bold font-display text-dojo-cyan mb-4">
                TECH STACK
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-dojo-purple bg-opacity-30 border border-dojo-purple rounded-lg text-dojo-text font-display"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-4 pt-8">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-dojo-cyan text-dojo-dark rounded-lg font-display font-bold hover:shadow-glow-cyan transition-all"
              >
                LIVE DEMO
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-dojo-purple text-white rounded-lg font-display font-bold hover:shadow-glow-purple transition-all"
              >
                VIEW CODE
              </motion.a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
