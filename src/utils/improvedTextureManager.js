import * as THREE from 'three';
import { UV_REGIONS, uvToCanvas, getUVRegion, calculatePlacement } from './uvMapping';

export class ImprovedTextureManager {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.texture = null;
    this.canvasSize = 2048; // Higher resolution for better quality
  }

  initialize() {
    // Create main canvas
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.canvasSize;
    this.canvas.height = this.canvasSize;
    this.ctx = this.canvas.getContext('2d');
    
    // Clear with white background
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(0, 0, this.canvasSize, this.canvasSize);
    
    // Create Three.js texture
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.flipY = false; // Critical for GLB
    this.texture.encoding = THREE.sRGBEncoding;
    this.texture.needsUpdate = true;
    
    return this.texture;
  }

  // Apply base color to entire canvas
  setBaseColor(color) {
    if (!this.ctx) return;
    
    this.ctx.fillStyle = color;
    this.ctx.fillRect(0, 0, this.canvasSize, this.canvasSize);
    
    if (this.texture) {
      this.texture.needsUpdate = true;
    }
  }

  // Add logo to specific region
  addLogo(imageUrl, side = 'front', position = { x: 0.5, y: 0.5 }, scale = 0.3) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        const region = getUVRegion(side);
        const placement = calculatePlacement(region, position, scale);
        
        // Calculate pixel positions
        const x = placement.x * this.canvasSize;
        const y = placement.y * this.canvasSize;
        const width = placement.width * this.canvasSize;
        const height = (img.height / img.width) * width; // Maintain aspect ratio
        
        // Draw centered at position
        this.ctx.drawImage(
          img,
          x - width / 2,
          y - height / 2,
          width,
          height
        );
        
        if (this.texture) {
          this.texture.needsUpdate = true;
        }
        
        resolve();
      };
      
      img.onerror = reject;
      img.src = imageUrl;
    });
  }

  // Add text to specific region
  addText(text, side = 'front', options = {}) {
    if (!this.ctx || !text) return;
    
    const {
      position = { x: 0.5, y: 0.7 },
      fontSize = 48,
      fontFamily = 'Arial',
      color = '#000000',
      strokeColor = '#ffffff',
      strokeWidth = 2,
      fontWeight = 'bold'
    } = options;
    
    const region = getUVRegion(side);
    const placement = calculatePlacement(region, position, 1.0);
    
    // Calculate pixel positions
    const x = placement.x * this.canvasSize;
    const y = placement.y * this.canvasSize;
    
    // Setup text style
    this.ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    
    // Draw stroke if specified
    if (strokeWidth > 0) {
      this.ctx.strokeStyle = strokeColor;
      this.ctx.lineWidth = strokeWidth;
      this.ctx.strokeText(text, x, y);
    }
    
    // Draw fill text
    this.ctx.fillStyle = color;
    this.ctx.fillText(text, x, y);
    
    if (this.texture) {
      this.texture.needsUpdate = true;
    }
  }

  // Add curved text (for collar or sleeves)
  addCurvedText(text, side = 'collar', options = {}) {
    if (!this.ctx || !text) return;
    
    const {
      fontSize = 24,
      fontFamily = 'Arial',
      color = '#000000',
      radius = 150,
      angle = 0
    } = options;
    
    const region = getUVRegion(side);
    const centerX = region.x * this.canvasSize;
    const centerY = region.y * this.canvasSize;
    
    this.ctx.save();
    this.ctx.translate(centerX, centerY);
    this.ctx.font = `bold ${fontSize}px ${fontFamily}`;
    this.ctx.fillStyle = color;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    
    // Draw each character along the curve
    const characters = text.split('');
    const angleStep = (Math.PI / 4) / characters.length;
    
    characters.forEach((char, i) => {
      const charAngle = angle - (angleStep * characters.length / 2) + (angleStep * i);
      this.ctx.save();
      this.ctx.rotate(charAngle);
      this.ctx.translate(0, -radius);
      this.ctx.rotate(Math.PI / 2);
      this.ctx.fillText(char, 0, 0);
      this.ctx.restore();
    });
    
    this.ctx.restore();
    
    if (this.texture) {
      this.texture.needsUpdate = true;
    }
  }

  // Apply a full texture/pattern
  applyPattern(imageUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        // Create pattern
        const pattern = this.ctx.createPattern(img, 'repeat');
        this.ctx.fillStyle = pattern;
        this.ctx.fillRect(0, 0, this.canvasSize, this.canvasSize);
        
        if (this.texture) {
          this.texture.needsUpdate = true;
        }
        
        resolve();
      };
      
      img.onerror = reject;
      img.src = imageUrl;
    });
  }

  // Clear specific region
  clearRegion(side) {
    if (!this.ctx) return;
    
    const region = getUVRegion(side);
    const x = region.bounds.minX * this.canvasSize;
    const y = region.bounds.minY * this.canvasSize;
    const width = (region.bounds.maxX - region.bounds.minX) * this.canvasSize;
    const height = (region.bounds.maxY - region.bounds.minY) * this.canvasSize;
    
    // Clear with white
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(x, y, width, height);
    
    if (this.texture) {
      this.texture.needsUpdate = true;
    }
  }

  // Clear entire canvas
  clear() {
    if (!this.ctx) return;
    
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(0, 0, this.canvasSize, this.canvasSize);
    
    if (this.texture) {
      this.texture.needsUpdate = true;
    }
  }

  // Debug: Show UV regions
  showUVDebug() {
    if (!this.ctx) return;
    
    const drawRegion = (region, label, color = 'rgba(255, 0, 0, 0.3)') => {
      this.ctx.strokeStyle = color;
      this.ctx.lineWidth = 2;
      
      const x = region.bounds.minX * this.canvasSize;
      const y = region.bounds.minY * this.canvasSize;
      const width = (region.bounds.maxX - region.bounds.minX) * this.canvasSize;
      const height = (region.bounds.maxY - region.bounds.minY) * this.canvasSize;
      
      this.ctx.strokeRect(x, y, width, height);
      
      // Add label
      this.ctx.fillStyle = color;
      this.ctx.font = '24px Arial';
      this.ctx.fillText(label, region.x * this.canvasSize, region.y * this.canvasSize);
    };
    
    drawRegion(UV_REGIONS.front, 'FRONT', 'rgba(255, 0, 0, 0.3)');
    drawRegion(UV_REGIONS.back, 'BACK', 'rgba(0, 255, 0, 0.3)');
    drawRegion(UV_REGIONS.collar, 'COLLAR', 'rgba(0, 0, 255, 0.3)');
    drawRegion(UV_REGIONS.leftSleeve, 'L-SLEEVE', 'rgba(255, 255, 0, 0.3)');
    drawRegion(UV_REGIONS.rightSleeve, 'R-SLEEVE', 'rgba(255, 0, 255, 0.3)');
    
    if (this.texture) {
      this.texture.needsUpdate = true;
    }
  }

  // Get canvas for external use
  getCanvas() {
    return this.canvas;
  }

  // Get texture for Three.js
  getTexture() {
    return this.texture;
  }

  // Save current design as image
  saveAsImage(filename = 'polo-design.png') {
    if (!this.canvas) return;
    
    this.canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // Dispose resources
  dispose() {
    if (this.texture) {
      this.texture.dispose();
    }
    
    this.canvas = null;
    this.ctx = null;
    this.texture = null;
  }
}

export default ImprovedTextureManager;