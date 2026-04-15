# ⚔️ DIGITAL DOJO PORTFOLIO — AI BUILD SPEC

You are an expert frontend engineer, motion designer, and UI/UX specialist.

Your task is to generate a **high-end, animated portfolio website** using:

- React (Vite)
- Tailwind CSS
- Framer Motion
- Optional: GSAP / Three.js

This portfolio must feel like an **immersive anime-inspired futuristic experience**, not a basic website.

---

# 🧠 PROJECT IDENTITY

## Theme:
**"Digital Dojo: Developer–Designer Arena"**

## Concept:
A futuristic anime-inspired control system where each project is a **mission**.

## User Role:
Visitor = "Explorer"  
Portfolio Owner = "UI Architect & MERN Engineer"

---

# 🎨 DESIGN SYSTEM

## Colors:
- Background: #0B0F1A (Deep dark)
- Primary: #7C3AED (Neon Purple)
- Secondary: #06B6D4 (Cyan Glow)
- Accent: #EC4899 (Pink Glow)
- Text: #E5E7EB (Soft white)

## Typography:
- Headings: Bold, futuristic (e.g., Orbitron / Space Grotesk)
- Body: Clean sans-serif (Inter)

## UI Style:
- Glassmorphism panels
- Neon glow borders
- Soft shadows
- Floating elements

---

# 🧩 LAYOUT STRUCTURE

## 1. HERO SECTION (System Boot)
- Animated intro (like system initializing)
- Text:
  - "Sadiq Ridwan"
  - "UI/UX Designer & MERN Stack Developer"
- CTA: "Enter Dojo"

---

## 2. MAIN SECTION (Mission Control)

### Layout:
Split Screen

LEFT:
- Project Title (Mission Name)
- Description
- Role
- Tech Stack
- Buttons:
  - View Case Study
  - View Code

RIGHT:
- Animated preview container
- Image/video collage
- 3D tilt effect
- Glow border

---

## 3. PROJECT INTERACTION

### Behavior:
- Scroll = switch between missions
- Hover = preview animates
- Click = fullscreen expansion

---

## 4. FULLSCREEN MODE (Deep Dive)

- Smooth zoom transition
- Case study layout:
  - Problem
  - Process
  - Solution
  - Screens
  - Live Demo
  - GitHub Link

---

## 5. DUAL MODE TOGGLE

Top navigation toggle:

- Designer Mode
- Developer Mode

### Designer Mode:
- Focus on UI/UX case studies

### Developer Mode:
- Focus on:
  - Architecture
  - Code
  - Backend logic

---

## ✨ ANIMATION REQUIREMENTS

## Page Load:
- Fade + glitch effect
- Staggered text reveal

## Cursor:
- Custom glowing cursor
- Expands on hover
- Magnetic buttons

## Scroll:
- Smooth transitions
- Snap sections or horizontal scroll

## Hover Effects:
- Card tilt (3D)
- Glow intensification
- Image distortion (subtle)

## Transitions:
- Zoom into project
- Background blur
- Modal expansion

---

# 🛠️ COMPONENT STRUCTURE

Create reusable components:

- Navbar
- HeroSection
- MissionCard
- PreviewPanel
- FullscreenModal
- ModeToggle
- CustomCursor

---

# 📂 PROJECT DATA STRUCTURE

Use this format:

```js
const projects = [
  {
    title: "QEICS",
    role: "UI Architect + MERN Developer",
    description: "Quota Event Invitation platform with Organizer dashboard",
    tech: ["React", "Node", "MongoDB", "Tailwind"],
    images: [],
    video: "",
    github: "",
    live: ""
  }
];