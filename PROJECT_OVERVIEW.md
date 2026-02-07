# Devansh Portfolio Project Overview

## What is this project?
This is a personal portfolio website for Devansh, built as a single-page React application. It showcases his skills, projects, career timeline, and work in AI agents.

## Tech Stack
- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite (for fast development and building)
- **Styling**: Tailwind CSS (utility-first CSS framework)
- **Animations**: Framer Motion and GSAP (for smooth animations)
- **Creative Coding**: p5.js (for interactive graphics)
- **Code Quality**: ESLint (for linting), TypeScript (for type safety)

## Project Structure
```
devansh-portfolio/
├── public/          # Static assets
├── src/
│   ├── components/  # React components
│   │   ├── Hero.tsx      # Introduction section
│   │   ├── Timeline.tsx  # Career timeline
│   │   ├── CaseStudies.tsx # Project showcases
│   │   ├── AIAgents.tsx  # AI-related work
│   │   ├── Skills.tsx    # Technical skills
│   │   └── CTA.tsx       # Call to action (contact)
│   ├── App.tsx      # Main app component
│   ├── main.tsx     # App entry point
│   └── index.css    # Global styles
├── package.json     # Dependencies and scripts
├── vite.config.ts   # Build configuration
└── index.html       # HTML template
```

## Key Components
- **Hero**: Welcome section with introduction
- **Timeline**: Visual representation of career milestones
- **Case Studies**: Detailed project examples
- **AI Agents**: Showcase of AI/ML work
- **Skills**: List of technical competencies
- **CTA**: Contact information and call-to-action

## How to Run
1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Build for production: `npm run build`
4. Preview production build: `npm run preview`

## Dependencies
- React ecosystem (React, React DOM)
- Animation libraries (Framer Motion, GSAP)
- Styling (Tailwind CSS, PostCSS, Autoprefixer)
- Creative coding (p5.js)
- Development tools (Vite, TypeScript, ESLint)