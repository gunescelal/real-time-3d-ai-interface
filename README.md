# Real-Time 3D AI Interface

Real-time hand gesture–controlled 3D particle interface built with **Three.js** and **MediaPipe Hands**.  
This project demonstrates an interactive human–computer interface where hand movements directly control and transform complex 3D particle systems in real time.

> Focus: gesture-based control, real-time visualization, and AI-assisted interaction design.

---

## Project Overview

This prototype explores how **hand gestures** can be used as an intuitive control mechanism for real-time 3D systems.

The system:
- Tracks a single hand using AI-based vision
- Maps hand movement to 3D rotation
- Uses gesture states (open hand / fist) as discrete commands
- Morphs thousands of particles into different geometric and symbolic forms

The project is designed as a **foundation** for:
- UAV / drone control interfaces  
- Simulation dashboards  
- Defense and aerospace visualization systems  
- Experimental human–machine interaction (HCI)

---

##  Interaction Logic

- **Hand movement** → rotates the 3D particle system
- **Fist gesture** → switches between predefined system states (shapes)
- **Smooth interpolation** → particles transition organically between forms

No physical controllers are used — interaction is fully vision-based.

---

##  Available Forms (States)

- **CELAL** (text-based particle form)
- **Cyber Torus**
- **Starburst**
- **Blackhole**
- **Saturn (planet + ring system)**
- **Heart (dynamic pulse animation)**

Each form represents a different spatial configuration of the same particle system.

---

##  Technologies Used

- **JavaScript (ES6)**
- **Three.js** – real-time 3D rendering
- **MediaPipe Hands** – AI-based hand tracking
- **WebGL** – GPU-accelerated graphics
- **HTML5 / CSS3**

No external frameworks or UI libraries are used.

---

## Project Structure

real-time-3d-ai-interface/
├── index.html
├── style.css
├── src/
│ ├── core.js # Three.js scene, camera, renderer, animation loop
│ ├── particles.js # Particle generation and shape logic
│ ├── handTracker.js# MediaPipe hand tracking and gesture logic
│ └── main.js # Application bootstrap



The codebase is intentionally modular to reflect professional real-time system architecture.

---

##  Running the Project

Because the project uses camera access, it must be served from a local server.

Recommended:
```bash
# VS Code Live Server
Right click index.html → Open with Live Server
