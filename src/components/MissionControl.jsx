import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../utils/projects'
import MissionCard from './MissionCard'
import FullscreenModal from './FullscreenModal'

export default function MissionControl({ mode, selectedProject, setSelectedProject }) {
  const filteredProjects = projects.filter(project => {
    if (mode === 'designer') return project.designerFocus
    if (mode === 'developer') return project.developerFocus
    return true
  })

  return (
    <section className="min-h-screen py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold font-display text-dojo-cyan mb-16 text-center"
        >
          MISSION CONTROL
        </motion.h2>

        <div className="space-y-20">
          {filteredProjects.map((project, index) => (
            <MissionCard
              key={project.id}
              project={project}
              index={index}
              isSelected={selectedProject?.id === project.id}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <FullscreenModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}
