# Three.js Infinite Terrain Geometry

A visually striking experimental 3D terrain simulation built with Three.js. This project demonstrates vertex displacement techniques using heightmaps to create dynamic, procedural-looking landscapes with a seamless infinite scrolling effect.

## 🚀 Overview

This application leverages the power of Three.js to transform static image data into a 3D landscape. By reading the pixel values of a heightmap (`terrain1.png`), the script displaces the vertices of a `PlaneGeometry` to create mountain ranges and valleys. The landscape is composed of multiple planes that cycle continuously, creating the illusion of an endless journey across a wireframe world.

## ✨ Key Features

- **Vertex Displacement**: Dynamic generation of 3D terrain based on pixel data from heightmap images.
- **Infinite Scrolling**: A multi-plane system that cycles geometries seamlessly to provide an endless landscape experience.
- **Retro Aesthetic**: A stylized wireframe material with transparent overlays for a modern, high-tech visual feel.
- **Responsive Design**: The WebGL renderer automatically adapts to window resizing, maintaining aspect ratio and coverage.
- **Texture Sampling**: Real-time canvas-based pixel sampling to map image luminance to vertex height.

## 🛠️ Tech Stack

- **[Three.js](https://threejs.org/)**: The core 3D engine used for rendering and geometry manipulation.
- **Vanilla JavaScript**: Modern ES6+ modules for application logic.
- **CSS3**: Flexible layout styling and custom color tokens.
- **HTML5**: Semantic structure and WebGL container.

## 📁 Project Structure

```text
├── assets/
│   └── img/           # Heightmap textures (terrain.png, terrain1.png, etc.)
├── css/
│   └── style.css      # Core styles and layout
├── js/
│   └── plane-geomertry.js # Main Three.js logic (displacement & animation)
├── index.html         # Application entry point
└── README.md          # Project documentation
```

## 🚥 Getting Started

### Prerequisites

You will need a local web server to run this project due to browser security restrictions regarding loading textures from local files (CORS).

### Running Locally

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   ```

2. **Serve the project**:
   Using `npx` (comes with Node.js):
   ```bash
   npx serve .
   ```
   Or using Python:
   ```bash
   python3 -m http.server
   ```

3. **View the app**:
   Open your browser and navigate to `http://localhost:3000` (or the port provided by your server).

## 🧪 Experiments

You can experiment with different terrains by modifying the texture source in `js/plane-geomertry.js`. The project includes several variations:
- `terrain.png`
- `terrain1.png`
- `terrain2.png`
- `terrain3.png`

Adjust the `scale` variable in the vertex displacement loop to change the mountain heights!

---
*Created as part of the ThreeJS-Stuff collection.*
