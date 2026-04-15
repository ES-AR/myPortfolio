import { motion } from 'framer-motion'
import ModeToggle from './ModeToggle'

export default function Navbar({ mode, setMode }) {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-dojo-cyan border-opacity-20"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <motion.h1
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold font-display text-dojo-purple"
        >
          ⚔️ Digital Dojo
        </motion.h1>
        
        <ModeToggle mode={mode} setMode={setMode} />
      </div>
    </motion.nav>
  )
}
