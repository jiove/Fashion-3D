import * as THREE from 'three';

export class DynamicTextureManager {
  constructor() {
    this.textureCache = new Map();
    this.canvasCache = new Map();
  }

  createCanvasTexture(id, width = 1024, height = 1024) {
    if (this.canvasCache.has(id)) {
      return this.canvasCache.get(id);
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // Background trasparente iniziale
    ctx.clearRect(0, 0, width, height);
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.flipY = false; // CRITICAL for GLB
    texture.encoding = THREE.sRGBEncoding;
    texture.needsUpdate = true;
    
    const result = { canvas, ctx, texture };
    this.canvasCache.set(id, result);
    
    return result;
  }

  setCanvasBackground(canvasData, color) {
    const { canvas, ctx, texture } = canvasData;
    
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    texture.needsUpdate = true;
    return texture;
  }

  applyLogoToCanvas(canvasData, logo, position = { x: 0.5, y: 0.5 }, scale = 1) {
    const { canvas, ctx, texture } = canvasData;
    
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        // Calculate position and dimensions
        const logoWidth = img.width * scale;
        const logoHeight = img.height * scale;
        const x = (canvas.width * position.x) - (logoWidth / 2);
        const y = (canvas.height * position.y) - (logoHeight / 2);
        
        // Draw logo
        ctx.drawImage(img, x, y, logoWidth, logoHeight);
        
        texture.needsUpdate = true;
        resolve(texture);
      };
      img.src = logo;
    });
  }

  addTextToCanvas(canvasData, text, options = {}) {
    const { canvas, ctx, texture } = canvasData;
    
    const {
      fontSize = 64,
      fontFamily = 'Arial',
      color = '#000000',
      position = { x: 0.5, y: 0.5 },
      rotation = 0,
      curved = false,
      strokeColor = null,
      strokeWidth = 0
    } = options;
    
    ctx.save();
    
    // Positioning
    const x = canvas.width * position.x;
    const y = canvas.height * position.y;
    
    ctx.translate(x, y);
    ctx.rotate(rotation * Math.PI / 180);
    
    // Text style
    ctx.font = `bold ${fontSize}px ${fontFamily}`;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Stroke if specified
    if (strokeColor && strokeWidth > 0) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = strokeWidth;
      ctx.strokeText(text, 0, 0);
    }
    
    if (curved) {
      this.drawCurvedText(ctx, text, 0, 0, 200, Math.PI / 4);
    } else {
      ctx.fillText(text, 0, 0);
    }
    
    ctx.restore();
    texture.needsUpdate = true;
    
    return texture;
  }

  drawCurvedText(ctx, text, x, y, radius, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-angle / 2);
    
    for (let i = 0; i < text.length; i++) {
      ctx.rotate(angle / text.length);
      ctx.save();
      ctx.translate(0, -radius);
      ctx.fillText(text[i], 0, 0);
      ctx.restore();
    }
    
    ctx.restore();
  }

  clearCanvas(canvasData) {
    const { canvas, ctx } = canvasData;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (canvasData.texture) {
      canvasData.texture.needsUpdate = true;
    }
  }

  mergeTextures(baseTexture, overlayTexture, blendMode = 'normal') {
    const mergedCanvas = document.createElement('canvas');
    mergedCanvas.width = 2048;
    mergedCanvas.height = 2048;
    const ctx = mergedCanvas.getContext('2d');
    
    // Base texture
    if (baseTexture.image) {
      ctx.drawImage(baseTexture.image, 0, 0, mergedCanvas.width, mergedCanvas.height);
    }
    
    // Blend mode
    ctx.globalCompositeOperation = blendMode;
    
    // Overlay
    if (overlayTexture.image) {
      ctx.drawImage(overlayTexture.image, 0, 0, mergedCanvas.width, mergedCanvas.height);
    }
    
    const mergedTexture = new THREE.CanvasTexture(mergedCanvas);
    mergedTexture.flipY = false;
    mergedTexture.needsUpdate = true;
    
    return mergedTexture;
  }

  applyFullTexture(canvasData, imageUrl) {
    const { canvas, ctx, texture } = canvasData;
    
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        texture.needsUpdate = true;
        resolve(texture);
      };
      img.src = imageUrl;
    });
  }
  
  dispose() {
    this.textureCache.forEach(texture => texture.dispose());
    this.canvasCache.clear();
    this.textureCache.clear();
  }
}

export default DynamicTextureManager;