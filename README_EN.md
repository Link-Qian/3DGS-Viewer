# 3DGS Viewer

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License">
  <img src="https://img.shields.io/badge/Three.js-r170-049ef4.svg" alt="Three.js">
  <img src="https://img.shields.io/badge/3DGS-WebGL-8b5cf6.svg" alt="3DGS">
</p>

<p align="center">
  <strong>A General-Purpose 3D Gaussian Splatting Model Viewer</strong><br>
  Map Navigation · Multi-Model Switching · Interactive Browsing · AI Chat Assistant
</p>

---

[中文](./README.md) | English

---

## Overview

3DGS Viewer is a lightweight, browser-based 3D Gaussian Splatting model viewer. No backend, no database — just a static file server and you're ready to interactively browse your 3DGS models in the browser.

Whether it's cultural heritage digitization, scene reconstruction demos, or technical showcases, you can deploy it in minutes.

## Features

- **Map Navigation** — Leaflet-powered map on the homepage, with geo-markers for each model; click to fly in and view details
- **Interactive 3D Browsing** — Drag to rotate, right-drag to pan, scroll to zoom; auto-rotate and reset view supported
- **Multi-Model Management** — Host multiple PLY models simultaneously, switch via map cards or navigation
- **AI Chat Assistant** — OpenAI / Kimi / DeepSeek compatible API, with configurable system prompts
- **Character Guide** — Animated mascot in the lower-left corner with typewriter-style dialogue bubbles
- **Responsive Design** — Adapts to desktop and mobile, frosted-glass UI aesthetics
- **Zero Backend Dependencies** — Pure static assets, one command to start with Node.js

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- A modern browser with WebGL support (Chrome / Edge / Firefox)

### 1. Clone the Repository

```bash
git clone https://github.com/Link-Qian/3dgs.github.io.git
cd 3dgs.github.io
```

### 2. Place Your Model Files

Put your Gaussian Splatting `.ply` files into the project directory. Suggested structure:

```
├── my-model/
│   └── 3DGS.ply       # Your model file
├── another-model/
│   └── 3DGS.ply
```

### 3. Place Character Images (Optional)

A character assistant is displayed in the lower-left corner. Place your PNG images in the `images/` directory. You can replace them with any images you like. The file names are configured in the `characterImages` array in `index.html`.

### 4. Configure AI Chat (Optional)

In `index.html`, `model1.html`, and `model2.html`, set the following:

```javascript
const OPENAI_API_KEY = 'sk-your-api-key';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const OPENAI_MODEL = 'gpt-3.5-turbo';
```

Compatible with any OpenAI-format API service.

### 5. Start the Server

```bash
node server.js
```

Open `http://localhost:8080` in your browser.

## Project Structure

```
3dgs.github.io/
├── index.html
├── model1.html
├── model2.html
├── api_server.py                       # Flask API server (TTS & extensions)
├── server.js                           # Node.js static file server
├── README.md
├── README_EN.md
├── css/
│   ├── home.css
│   ├── index.css
│   ├── leaflet.css
│   └── model.css
├── js/
│   ├── gaussian-splats-3d.module.js    # 3DGS rendering engine
│   ├── three.module.js                 # Three.js core
│   ├── OrbitControls.js                # Orbit controls
│   ├── PLYLoader.js                    # PLY file loader
│   ├── home.js
│   ├── model1.js
│   └── model2.js
└── images/
```

## Controls

### Map Page

| Action               | Effect                                  |
| -------------------- | --------------------------------------- |
| Click a map marker   | Fly to model location, show detail card |
| Click a sidebar card | Navigate to the model viewer page       |
| Click the character  | Open AI chat panel                      |
| `Esc`                | Deselect / reset view                   |

### Model Viewer Page

| Action               | Effect                  |
| -------------------- | ----------------------- |
| Left-drag            | Rotate view             |
| Right-drag           | Pan view                |
| Scroll / +/- buttons | Zoom                    |
| ⟲ button             | Reset view              |
| ↻ button             | Toggle auto-rotate      |
| ↔ button             | Switch to another model |
| 💬 button            | Open AI chat panel      |

## Advanced Configuration

### Adding a New Model

1. Place a `.ply` file in a new directory
2. Copy `model1.html` as `model3.html`, update the model path and page title
3. Add a new entry in the model list section of `index.html` and in `js/home.js`
4. Add the corresponding link to the navigation Dock

### Changing the Default Camera View

Edit the Viewer configuration in the corresponding model page:

```javascript
const viewer = new GaussianSplats3D.Viewer({
  initialCameraPosition: [0, 0, -2],
  initialCameraLookAt: [0, 0, 0],
  // ...
});
```

### Tuning Rendering Performance

Modify the Viewer configuration:

```javascript
splatRenderQuality: 0.8,    // 0.1–1.0, lower = smoother
useWorkers: true,
workerConfig: {
  numWorkers: 4              // Adjust based on CPU cores
}
```

### Changing Map Tile Provider

Edit the `L.tileLayer` URL in `js/home.js` to use a different tile provider (OSM, Mapbox, etc.).

### Flask API Extension (Optional)

```bash
pip install flask flask-cors edge-tts
python api_server.py
```

Provides `/api/chat`, `/api/chat-with-voice`, and `/api/models` endpoints with TTS support.

## FAQ

### Port Already in Use

```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS / Linux
lsof -i :8080
kill -9 <PID>
```

### Black Screen / Model Not Loading

- Check the browser console for errors
- Verify that the `.ply` file path is correct and the file exists
- Ensure your browser supports WebGL (visit `chrome://gpu` or `about:support`)
- Try `Ctrl + F5` to force refresh

### Performance Issues / Lag

- Lower `splatRenderQuality` (e.g., 0.3–0.5)
- Reduce `numWorkers`
- Disable `dynamicResolution`
- Consider using a smaller or lower-density PLY file

### AI Chat Not Responding

- Verify that `OPENAI_API_KEY` is correctly set
- Check the browser console for CORS or network errors
- If using a proxy/mirror API, ensure the URL and model name are correct

## License

This project is open-sourced under the MIT License.
