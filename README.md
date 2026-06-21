# 🌌 Priyanshu Arya | 3D Creative Space Portfolio

Welcome to the repository of my personal portfolio website. Built with a modern, futuristic space-neon aesthetic, this web application features interactive 3D WebGL graphics, elegant glassmorphic cards, fluid micro-animations, and a responsive layout optimized for all device sizes (mobile, tablet, laptop, desktop).

🚀 **Live Preview**: [Priyanshu Arya - Portfolio](https://personal-portfolio-tau-five-91.vercel.app/)

---

## ✨ Features

- **Interactive 3D Graphics**: A floating, rotating wireframe orbital sphere with a glowing inner core rendered using Three.js and `@react-three/fiber` / `@react-three/drei`.
- **Space-Neon Theme**: Curated dark theme styling (`#05050c`) with vibrant neon purple, cyan, and blue glows, custom webkit scrollbars, and background dot grids.
- **Floating Soft Music Player**: A custom floating music controller in the bottom-left corner with Framer Motion audio soundwave bars that pulse dynamically during playback. Includes automatic browser autoplay compliance and loops Erik Satie's peaceful *Gymnopédie No. 1*.
- **Interactive Certificate Modal**: Custom achievements display cards with a verified badge indicator. Clicking "View Certificate" loads a premium glassmorphic modal displaying verified credentials from **Columbia+**, **Google**, and **Cisco**.
- **Fully Responsive Layout**: Dynamically handles layout structure across all viewports.
  - *Desktop/Laptop*: Splitted side-by-side columns with the 3D model shifted to the right to avoid content overlap.
  - *Mobile/Tablet*: Scaled-down 3D model shifted to the top placeholder container to keep the text in the lower half 100% legible against a dark background, hiding the scroll visualizer to prevent vertical overlapping.
- **Spotlight Effects**: Mouse-tracking radial gradient overlay that illuminates the background container as you hover.
- **Dynamic Typewriter Taglines**: Smooth vertical slide-and-fade rotating tags showcasing key developer roles.

---

## 🛠️ Tech Stack

- **Frontend Core**: [React](https://react.dev/) + [Vite](https://vite.dev/) (Fast HMR)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **3D Engine**: [Three.js](https://threejs.org/) via [@react-three/fiber](https://r3f.docs.pmnd.rs/getting-started/introduction) & [@react-three/drei](https://github.com/pmndrs/drei)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: Google Fonts (*Outfit* and *Inter*)

---

## 📁 Project Structure

```text
Portfolio/
├── public/                     # Static assets
│   ├── ambient.mp3             # Loop background piano track (Erik Satie's Gymnopedie No. 1)
│   ├── avatar.png              # Developer profile photo
│   ├── Priyanshu_Arya_Resume.pdf
│   └── *.png                   # Project screenshots & verified certificates
├── src/
│   ├── assets/                 # Image assets
│   ├── components/             # Reusable UI components
│   │   ├── Canvas3D.jsx        # Three.js 3D backdrop rendering logic
│   │   ├── Card3D.jsx          # Mouse tilt perspective effect wrapper
│   │   ├── MusicPlayer.jsx     # Floating music controller
│   │   └── Spotlight.jsx       # Custom mouse glow overlay
│   ├── data/
│   │   └── portfolioData.js    # Data store for projects, skills, certificates, and biography
│   ├── sections/               # Layout sections
│   │   ├── About.jsx           # Bio information & stats metrics grid
│   │   ├── Achievements.jsx    # Verified certificates grid & viewer modal
│   │   ├── Contact.jsx         # Connection links & message forms
│   │   ├── Footer.jsx          # Copyright, navigation, and scroll-to-top actions
│   │   ├── Hero.jsx            # Dynamic introduction & call-to-actions
│   │   ├── Navbar.jsx          # Glassmorphic header & responsive mobile drawer
│   │   └── Skills.jsx          # Skill categories with customized vector logos
│   ├── App.css                 # Section scroll overrides & custom styles
│   ├── App.jsx                 # Preloader engine and section assembly
│   ├── index.css               # Core styling tokens, animation keyframes, and custom utilities
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

Follow these steps to run the portfolio website on your local machine:

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### Installation

1. Clone the repository or navigate to the directory:
   ```bash
   cd Portfolio
   ```

2. Install all dependencies:
   ```bash
   npm install
   ```

### Running Locally

To run the Vite development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173` to view the site.

### Building for Production

To compile and minify the files for production deployment:
```bash
npm run build
```
This generates a production-optimized build in the `dist/` directory.

---

## 🎓 Education & Credentials

- **Degree**: Bachelor of Technology - Computer Science Engineering (3rd Year)
- **Institution**: Sagar Institute Of Science Technology And Research, Bhopal
- **Stats**: CGPA 8.00/10 | 500+ DSA Problems Solved | 4+ Projects Built | 5+ Verified Credentials

---

## 📄 License

This project is open-source and available under the MIT License.
