import * as THREE from 'three';
import { UV_REGIONS, getUVRegion, calculatePlacement } from './uvMapping';

export class TextureManagerV2 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.texture = null;
    this.canvasSize = 2048;
    this.isInitialized = false;
    this.currentColor = '#007ACC';
    this.logos = { front: null, back: null };
    this.texts = { front: '', back: '' };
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
    
    // Set initial color
    this.clearAndFillCanvas(this.currentColor);
    
    // Create texture
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.flipY = false; // Critical for GLB
    this.texture.encoding = THREE.sRGBEncoding;
    this.texture.anisotropy = 16; // Better quality
    this.texture.needsUpdate = true;
    
    this.isInitialized = true;
    return this.texture;
  }

  clearAndFillCanvas(color) {
    if (!this.ctx) return;
    
    // Save color
    this.currentColor = color;
    
    // Clear and fill with color
    this.ctx.fillStyle = color;
    this.ctx.fillRect(0, 0, this.canvasSize, this.canvasSize);
    
    // Redraw logos and texts if they exist
    this.redrawAll();
  }

  setBaseColor(color) {
    if (!this.ctx || !this.texture) return;
    
    this.currentColor = color;
    
    // Clear canvas with new color
    this.ctx.fillStyle = color;
    this.ctx.fillRect(0, 0, this.canvasSize, this.canvasSize);
    
    // Redraw all elements
    this.redrawAll();
    
    this.texture.needsUpdate = true;
  }

  redrawAll() {
    // Redraw all logos
    if (this.logos.front) {
      this.drawLogo(this.logos.front, 'front');
    }
    if (this.logos.back) {
      this.drawLogo(this.logos.back, 'back');
    }
    
    // Redraw all texts
    if (this.texts.front) {
      this.drawText(this.texts.front, 'front');
    }
    if (this.texts.back) {
      this.drawText(this.texts.back, 'back');
    }
  }

  addLogo(imageUrl, side = 'front', position = { x: 0.5, y: 0.5 }, scale = 0.3) {
    if (!this.ctx || !this.texture || !imageUrl) return Promise.resolve();
    
    // Store logo data
    this.logos[side] = { url: imageUrl, position, scale };
    
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        this.drawLogo({ img, position, scale }, side);
        resolve();
      };
      
      img.onerror = (err) => {
        console.error('Error loading logo:', err);
        reject(err);
      };
      
      // Handle both data URLs and regular URLs
      if (imageUrl.startsWith('data:') || imageUrl.startsWith('http')) {
        img.src = imageUrl;
      } else {
        img.src = imageUrl;
      }
    });
  }

  drawLogo(logoData, side) {
    if (!this.ctx) return;
    
    const region = getUVRegion(side);
    const placement = calculatePlacement(region, logoData.position || { x: 0.5, y: 0.5 }, logoData.scale || 0.3);
    
    if (logoData.img) {
      const x = placement.x * this.canvasSize;
      const y = placement.y * this.canvasSize;
      const width = placement.width * this.canvasSize;
      const height = (logoData.img.height / logoData.img.width) * width;
      
      this.ctx.drawImage(
        logoData.img,
        x - width / 2,
        y - height / 2,
        width,
        height
      );
    } else if (logoData.url) {
      // Reload the image if we only have URL
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        logoData.img = img;
        this.drawLogo(logoData, side);
      };
      img.src = logoData.url;
    }
    
    if (this.texture) {
      this.texture.needsUpdate = true;
    }
  }

  addText(text, side = 'front', options = {}) {
    if (!this.ctx || !this.texture) return;
    
    // Store text data
    this.texts[side] = text;
    
    const {
      position = { x: 0.5, y: 0.7 },
      fontSize = 48,
      fontFamily = 'Arial',
      color = '#FFFFFF',
      strokeColor = '#000000',
      strokeWidth = 2,
      fontWeight = 'bold'
    } = options;
    
    this.drawText(text, side, { position, fontSize, fontFamily, color, strokeColor, strokeWidth, fontWeight });
  }

  drawText(text, side, options = {}) {
    if (!this.ctx || !text) return;
    
    const {
      position = { x: 0.5, y: 0.7 },
      fontSize = 48,
      fontFamily = 'Arial',
      color = '#FFFFFF',
      strokeColor = '#000000',
      strokeWidth = 2,
      fontWeight = 'bold'
    } = options;
    
    const region = getUVRegion(side);
    const placement = calculatePlacement(region, position, 1.0);
    
    const x = placement.x * this.canvasSize;
    const y = placement.y * this.canvasSize;
    
    // Setup text style
    this.ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    
    // Draw stroke
    if (strokeWidth > 0) {
      this.ctx.strokeStyle = strokeColor;
      this.ctx.lineWidth = strokeWidth * 2;
      this.ctx.strokeText(text, x, y);
    }
    
    // Draw fill
    this.ctx.fillStyle = color;
    this.ctx.fillText(text, x, y);
    
    if (this.texture) {
      this.texture.needsUpdate = true;
    }
  }

  removeLogo(side) {
    this.logos[side] = null;
    this.refresh();
  }

  removeText(side) {
    this.texts[side] = '';
    this.refresh();
  }

  refresh() {
    if (!this.ctx) return;
    
    // Clear and redraw everything
    this.ctx.fillStyle = this.currentColor;
    this.ctx.fillRect(0, 0, this.canvasSize, this.canvasSize);
    this.redrawAll();
    
    if (this.texture) {
      this.texture.needsUpdate = true;
    }
  }

  clear() {
    if (!this.ctx) return;
    
    this.logos = { front: null, back: null };
    this.texts = { front: '', back: '' };
    
    this.ctx.fillStyle = this.currentColor;
    this.ctx.fillRect(0, 0, this.canvasSize, this.canvasSize);
    
    if (this.texture) {
      this.texture.needsUpdate = true;
    }
  }

  getTexture() {
    return this.texture;
  }

  dispose() {
    if (this.texture) {
      this.texture.dispose();
    }
    this.canvas = null;
    this.ctx = null;
    this.texture = null;
    this.isInitialized = false;
  }
}

export default TextureManagerV2;