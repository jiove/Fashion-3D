import * as THREE from 'three';
import { UV_REGIONS, getUVRegion, calculatePlacement } from './uvMapping';

export class TextureManagerV3 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.texture = null;
    this.canvasSize = 2048;
    this.isInitialized = false;
    
    // Store current state
    this.state = {
      baseColor: '#007ACC',
      collarColor: null, // Separate collar color
      buttonsColor: null, // Separate buttons color
      frontLogo: null,
      backLogo: null,
      frontLogos: [], // Array of front logos
      backLogos: [], // Array of back logos
      frontText: '',
      backText: '',
      frontLogoPosition: { x: 0.5, y: 0.4 },
      frontLogoScale: 0.25,
      backLogoPosition: { x: 0.5, y: 0.4 },
      backLogoScale: 0.25,
      frontTextPosition: { x: 0.5, y: 0.65 },
      frontTextScale: 1.0,
      backTextPosition: { x: 0.5, y: 0.65 },
      backTextScale: 1.0,
      textColor: '#FFFFFF',
      fontSize: 48,
      fontFamily: 'Arial'
    };
    
    // Cache loaded images
    this.imageCache = new Map();
  }

  initialize() {
    if (this.isInitialized) return this.texture;
    
    // Create canvas
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.canvasSize;
    this.canvas.height = this.canvasSize;
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
    
    if (!this.ctx) {
      console.error('Failed to get canvas context');
      return null;
    }
    
    // Initial render
    this.render();
    
    // Create texture
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.flipY = false;
    this.texture.colorSpace = THREE.SRGBColorSpace; // Updated for Three.js r152+
    this.texture.anisotropy = 16;
    this.texture.needsUpdate = true;
    
    this.isInitialized = true;
    return this.texture;
  }

  // Main render function - redraws everything from scratch
  render() {
    if (!this.ctx) return;
    
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvasSize, this.canvasSize);
    
    // Fill with base color
    this.ctx.fillStyle = this.state.baseColor;
    this.ctx.fillRect(0, 0, this.canvasSize, this.canvasSize);
    
    // Draw collar areas if custom color is set
    if (this.state.collarColor) {
      this.ctx.fillStyle = this.state.collarColor;
      // Left collar piece (bottom left of UV map)
      this.ctx.fillRect(
        this.canvasSize * 0.055,
        this.canvasSize * 0.81,
        this.canvasSize * 0.39,
        this.canvasSize * 0.14
      );
      // Right collar piece (bottom right of UV map)
      this.ctx.fillRect(
        this.canvasSize * 0.535,
        this.canvasSize * 0.81,
        this.canvasSize * 0.39,
        this.canvasSize * 0.14
      );
    }
    
    // Draw button areas if custom color is set
    if (this.state.buttonsColor) {
      this.ctx.fillStyle = this.state.buttonsColor;
      // Top button (far right of UV map)
      this.ctx.beginPath();
      this.ctx.arc(
        this.canvasSize * 0.915,
        this.canvasSize * 0.855,
        this.canvasSize * 0.025,
        0,
        Math.PI * 2
      );
      this.ctx.fill();
      // Bottom button (far right of UV map)
      this.ctx.beginPath();
      this.ctx.arc(
        this.canvasSize * 0.965,
        this.canvasSize * 0.895,
        this.canvasSize * 0.025,
        0,
        Math.PI * 2
      );
      this.ctx.fill();
    }
    
    // Draw multiple front logos
    for (const logo of this.state.frontLogos) {
      if (logo.url && this.imageCache.has(logo.url)) {
        this.drawLogo(
          this.imageCache.get(logo.url),
          'front',
          logo.position,
          logo.scale
        );
      }
    }
    
    // Draw multiple back logos
    for (const logo of this.state.backLogos) {
      if (logo.url && this.imageCache.has(logo.url)) {
        this.drawLogo(
          this.imageCache.get(logo.url),
          'back',
          logo.position,
          logo.scale
        );
      }
    }
    
    // Draw legacy single front logo if exists
    if (this.state.frontLogo && this.imageCache.has(this.state.frontLogo)) {
      this.drawLogo(
        this.imageCache.get(this.state.frontLogo),
        'front',
        this.state.frontLogoPosition,
        this.state.frontLogoScale
      );
    }
    
    // Draw legacy single back logo if exists
    if (this.state.backLogo && this.imageCache.has(this.state.backLogo)) {
      this.drawLogo(
        this.imageCache.get(this.state.backLogo),
        'back',
        this.state.backLogoPosition,
        this.state.backLogoScale
      );
    }
    
    // Draw front text if exists
    if (this.state.frontText) {
      this.drawText(
        this.state.frontText,
        'front',
        this.state.frontTextPosition,
        this.state.frontTextScale
      );
    }
    
    // Draw back text if exists
    if (this.state.backText) {
      this.drawText(
        this.state.backText,
        'back',
        this.state.backTextPosition,
        this.state.backTextScale
      );
    }
    
    // Update texture
    if (this.texture) {
      this.texture.needsUpdate = true;
    }
  }

  // Draw logo at specific position
  drawLogo(img, side, position, scale) {
    if (!this.ctx || !img) return;
    
    const region = getUVRegion(side);
    const placement = calculatePlacement(region, position, scale);
    
    const x = placement.x * this.canvasSize;
    const y = placement.y * this.canvasSize;
    const width = placement.width * this.canvasSize;
    const height = (img.height / img.width) * width;
    
    this.ctx.drawImage(
      img,
      x - width / 2,
      y - height / 2,
      width,
      height
    );
  }

  // Draw text at specific position
  drawText(text, side, position, scale) {
    if (!this.ctx || !text) return;
    
    const region = getUVRegion(side);
    const placement = calculatePlacement(region, position, 1.0);
    
    const x = placement.x * this.canvasSize;
    const y = placement.y * this.canvasSize;
    
    // Setup text style
    this.ctx.font = `bold ${this.state.fontSize * scale}px ${this.state.fontFamily}`;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    
    // Draw stroke
    const strokeColor = this.state.baseColor === '#FFFFFF' ? '#000000' : '#FFFFFF';
    this.ctx.strokeStyle = strokeColor;
    this.ctx.lineWidth = 3;
    this.ctx.strokeText(text, x, y);
    
    // Draw fill
    this.ctx.fillStyle = this.state.textColor;
    this.ctx.fillText(text, x, y);
  }

  // Update base color
  setBaseColor(color) {
    this.state.baseColor = color;
    this.render();
  }

  // Update collar color
  setCollarColor(color) {
    this.state.collarColor = color;
    this.render();
  }

  // Update buttons color
  setButtonsColor(color) {
    this.state.buttonsColor = color;
    this.render();
  }

  // Set front logo
  setFrontLogo(imageUrl) {
    if (!imageUrl) {
      this.state.frontLogo = null;
      this.imageCache.delete(this.state.frontLogo);
      this.render();
      return Promise.resolve();
    }
    
    this.state.frontLogo = imageUrl;
    
    // Load image if not cached
    if (!this.imageCache.has(imageUrl)) {
      return this.loadImage(imageUrl).then(img => {
        this.imageCache.set(imageUrl, img);
        this.render();
      });
    } else {
      this.render();
      return Promise.resolve();
    }
  }

  // Set back logo
  setBackLogo(imageUrl) {
    if (!imageUrl) {
      this.state.backLogo = null;
      this.imageCache.delete(this.state.backLogo);
      this.render();
      return Promise.resolve();
    }
    
    this.state.backLogo = imageUrl;
    
    // Load image if not cached
    if (!this.imageCache.has(imageUrl)) {
      return this.loadImage(imageUrl).then(img => {
        this.imageCache.set(imageUrl, img);
        this.render();
      });
    } else {
      this.render();
      return Promise.resolve();
    }
  }

  // Update front logo position
  updateFrontLogoPosition(position) {
    this.state.frontLogoPosition = position;
    this.render();
  }

  // Update front logo scale
  updateFrontLogoScale(scale) {
    this.state.frontLogoScale = scale;
    this.render();
  }

  // Update back logo position
  updateBackLogoPosition(position) {
    this.state.backLogoPosition = position;
    this.render();
  }

  // Update back logo scale
  updateBackLogoScale(scale) {
    this.state.backLogoScale = scale;
    this.render();
  }

  // Set front text
  setFrontText(text) {
    this.state.frontText = text;
    this.render();
  }

  // Set back text
  setBackText(text) {
    this.state.backText = text;
    this.render();
  }

  // Update front text position
  updateFrontTextPosition(position) {
    this.state.frontTextPosition = position;
    this.render();
  }

  // Update front text scale
  updateFrontTextScale(scale) {
    this.state.frontTextScale = scale;
    this.render();
  }

  // Update back text position
  updateBackTextPosition(position) {
    this.state.backTextPosition = position;
    this.render();
  }

  // Update back text scale
  updateBackTextScale(scale) {
    this.state.backTextScale = scale;
    this.render();
  }

  // Update text properties
  updateTextProperties(color, fontSize, fontFamily) {
    this.state.textColor = color || this.state.textColor;
    this.state.fontSize = fontSize || this.state.fontSize;
    this.state.fontFamily = fontFamily || this.state.fontFamily;
    this.render();
  }
  
  // Multiple logos methods
  setFrontLogos(logos) {
    this.state.frontLogos = logos;
    
    // Load all logo images
    const loadPromises = logos.map(logo => {
      if (logo.url && !this.imageCache.has(logo.url)) {
        return this.loadImage(logo.url).then(img => {
          this.imageCache.set(logo.url, img);
        }).catch(err => console.error('Failed to load logo:', err));
      }
      return Promise.resolve();
    });
    
    Promise.all(loadPromises).then(() => {
      this.render();
    });
  }
  
  setBackLogos(logos) {
    this.state.backLogos = logos;
    
    // Load all logo images
    const loadPromises = logos.map(logo => {
      if (logo.url && !this.imageCache.has(logo.url)) {
        return this.loadImage(logo.url).then(img => {
          this.imageCache.set(logo.url, img);
        }).catch(err => console.error('Failed to load logo:', err));
      }
      return Promise.resolve();
    });
    
    Promise.all(loadPromises).then(() => {
      this.render();
    });
  }
  
  addFrontLogo(logoUrl) {
    const newLogo = {
      id: Date.now(),
      url: logoUrl,
      position: { x: 0.5, y: 0.4 },
      scale: 0.25
    };
    
    this.state.frontLogos.push(newLogo);
    
    if (!this.imageCache.has(logoUrl)) {
      this.loadImage(logoUrl).then(img => {
        this.imageCache.set(logoUrl, img);
        this.render();
      });
    } else {
      this.render();
    }
    
    return newLogo;
  }
  
  addBackLogo(logoUrl) {
    const newLogo = {
      id: Date.now(),
      url: logoUrl,
      position: { x: 0.5, y: 0.4 },
      scale: 0.25
    };
    
    this.state.backLogos.push(newLogo);
    
    if (!this.imageCache.has(logoUrl)) {
      this.loadImage(logoUrl).then(img => {
        this.imageCache.set(logoUrl, img);
        this.render();
      });
    } else {
      this.render();
    }
    
    return newLogo;
  }
  
  updateFrontLogoById(id, updates) {
    const logo = this.state.frontLogos.find(l => l.id === id);
    if (logo) {
      Object.assign(logo, updates);
      this.render();
    }
  }
  
  updateBackLogoById(id, updates) {
    const logo = this.state.backLogos.find(l => l.id === id);
    if (logo) {
      Object.assign(logo, updates);
      this.render();
    }
  }
  
  removeFrontLogo(id) {
    this.state.frontLogos = this.state.frontLogos.filter(l => l.id !== id);
    this.render();
  }
  
  removeBackLogo(id) {
    this.state.backLogos = this.state.backLogos.filter(l => l.id !== id);
    this.render();
  }

  // Load image helper
  loadImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  }

  // Clear everything
  clear() {
    this.state = {
      baseColor: '#007ACC',
      collarColor: null,
      buttonsColor: null,
      frontLogo: null,
      backLogo: null,
      frontLogos: [],
      backLogos: [],
      frontText: '',
      backText: '',
      frontLogoPosition: { x: 0.5, y: 0.4 },
      frontLogoScale: 0.25,
      backLogoPosition: { x: 0.5, y: 0.4 },
      backLogoScale: 0.25,
      frontTextPosition: { x: 0.5, y: 0.65 },
      frontTextScale: 1.0,
      backTextPosition: { x: 0.5, y: 0.65 },
      backTextScale: 1.0,
      textColor: '#FFFFFF',
      fontSize: 48,
      fontFamily: 'Arial'
    };
    
    this.imageCache.clear();
    this.render();
  }

  // Get texture
  getTexture() {
    return this.texture;
  }

  // Dispose
  dispose() {
    if (this.texture) {
      this.texture.dispose();
    }
    this.canvas = null;
    this.ctx = null;
    this.texture = null;
    this.imageCache.clear();
    this.isInitialized = false;
  }
}

export default TextureManagerV3;