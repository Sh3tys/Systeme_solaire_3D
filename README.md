# Solar System

A Three.js solar system demo built with Vite. It renders the Sun, the eight planets, several moons, Saturn's rings, and a starfield background.

## Requirements

- Node.js 18 or newer
- npm

## Install

```bash
npm install
```

## Run the project

Start the local development server:

```bash
npm run dev
```

Vite will print a local URL in the terminal. Open it in your browser to view the simulation.

## Available scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run preview` - preview the production build locally

## Controls

Use the mouse to orbit around the solar system and zoom in or out.

## Project Structure

- `src/index.html` - app entry HTML
- `src/main.js` - scene setup and animation loop
- `src/solar-system.js` - solar system assembly
- `src/planet.js` - reusable planet body logic
- `assets/` - textures used by the scene
