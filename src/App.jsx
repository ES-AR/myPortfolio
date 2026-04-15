import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import MissionControl from './components/MissionControl'
import CustomCursor from './components/CustomCursor'

export default function App() {
  const [mode, setMode] = useState('designer') // 'designer' or 'developer'
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <div className="min-h-screen bg-dojo-dark cursor-dojo">
      <CustomCursor />
      <Navbar mode={mode} setMode={setMode} />
      <HeroSection />
      <MissionControl mode={mode} selectedProject={selectedProject} setSelectedProject={setSelectedProject} />
    </div>
  )
}
