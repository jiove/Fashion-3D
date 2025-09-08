# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Polo Shirt 3D Configurator - A React Three Fiber application for customizing 3D polo shirts with real-time preview.

## Commands

```bash
# Development
npm run dev        # Start dev server on http://localhost:5173
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

## Architecture

### Core Technologies
- **React Three Fiber** + **Three.js** for 3D rendering
- **Zustand** for state management (`src/store/configuratorStore.js`)
- **Fabric.js** for texture generation
- **Vite** as build tool
- **Tailwind CSS** for styling

### Key Components Structure

1. **3D Rendering Pipeline**
   - `CanvasModel.jsx` - Main Three.js canvas setup with lighting and environment
   - `CameraRig.jsx` - Camera animations and mouse-based model rotation
   - `PoloShirtModelV4.jsx` - Active model component (latest version used)
   - Model file: `public/models/PoloShirtWithButtons.glb`

2. **State Management**
   - `configuratorStore.js` - Centralized Zustand store containing:
     - Colors (base, collar, buttons)
     - Logos (front/back with positions and scales)
     - Text configurations
     - Texture management
     - UI state (currentSide, editMode)

3. **Texture System**
   - Multiple texture managers in `src/utils/`:
     - `textureManagerV3.js` - Current active version
     - Handles logo placement, text rendering, UV mapping
   - Canvas-based texture generation (1024x1024)
   - Real-time texture updates applied to 3D model

4. **UI Components**
   - `PlayfulConfiguratorUI.jsx` - Main configuration panel (active)
   - `MultiLogoManager.jsx` - Handles multiple logo uploads and positioning
   - `PlayfulPositionControl.jsx` - Logo/text positioning controls

## Important Implementation Details

### Camera and Model Rotation
- Model rotation follows mouse pointer via `CameraRig.jsx`
- Smooth lerping animations applied to rotation and position
- OrbitControls disabled for rotation (enableRotate={false})
- Zoom functionality retained via mouse scroll

### Texture Application
- Textures generated on HTML canvas then applied to 3D model
- UV coordinates mapped for front/back/sleeve placement
- `texture.flipY = false` required for correct orientation
- Real-time updates trigger texture regeneration

### Model Requirements
- GLB format with proper UV mapping
- Separate materials for base, collar, buttons
- Material names must match: 'base', 'collar', 'buttons'

## Common Issues and Solutions

1. **Texture not appearing**: Check UV maps in Blender, ensure flipY=false
2. **Model not loading**: Verify GLB path in public/models/
3. **Performance issues**: Reduce texture resolution or implement debouncing
4. **Logo positioning**: Adjust UV coordinates in texture manager

## Development Workflow

When modifying 3D functionality:
1. Check active model version (currently PoloShirtModelV4)
2. Test texture updates in textureManagerV3
3. Verify state updates in configuratorStore
4. Test on different viewport sizes (responsive breakpoints at 1260px, 600px)