import { motion } from 'framer-motion'

export default function ModeToggle({ mode, setMode }) {
  return (
    <div className="flex gap-4">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setMode('designer')}
        className={`px-6 py-2 rounded-lg font-display transition-all ${
          mode === 'designer'
            ? 'bg-dojo-purple text-white shadow-glow-purple'
            : 'bg-transparent border border-dojo-purple text-dojo-purple hover:border-dojo-cyan'
        }`}
      >
        Designer Mode
      </motion.button>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setMode('developer')}
        className={`px-6 py-2 rounded-lg font-display transition-all ${
          mode === 'developer'
            ? 'bg-dojo-cyan text-white shadow-glow-cyan'
            : 'bg-transparent border border-dojo-cyan text-dojo-cyan hover:border-dojo-purple'
        }`}
      >
        Developer Mode
      </motion.button>
    </div>
  )
}
