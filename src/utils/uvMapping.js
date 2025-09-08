// UV Mapping configuration for polo shirt based on the UV layout
// The UV map shows: front, back, collar, sleeves, and buttons

export const UV_REGIONS = {
  // Front panel (left side of UV)
  front: {
    x: 0.25,      // center X of front panel
    y: 0.5,       // center Y of front panel
    width: 0.4,   // width of front area
    height: 0.6,  // height of front area
    bounds: {
      minX: 0.05,
      maxX: 0.45,
      minY: 0.2,
      maxY: 0.8
    }
  },
  
  // Back panel (right side of UV)
  back: {
    x: 0.75,      // center X of back panel
    y: 0.5,       // center Y of back panel
    width: 0.4,   // width of back area
    height: 0.6,  // height of back area
    bounds: {
      minX: 0.55,
      maxX: 0.95,
      minY: 0.2,
      maxY: 0.8
    }
  },
  
  // Collar (top center)
  collar: {
    x: 0.5,
    y: 0.9,
    width: 0.3,
    height: 0.1,
    bounds: {
      minX: 0.35,
      maxX: 0.65,
      minY: 0.85,
      maxY: 0.95
    }
  },
  
  // Left sleeve (top left small rectangle)
  leftSleeve: {
    x: 0.125,
    y: 0.9,
    width: 0.1,
    height: 0.15,
    bounds: {
      minX: 0.075,
      maxX: 0.175,
      minY: 0.825,
      maxY: 0.975
    }
  },
  
  // Right sleeve (top right small rectangle)
  rightSleeve: {
    x: 0.875,
    y: 0.9,
    width: 0.1,
    height: 0.15,
    bounds: {
      minX: 0.825,
      maxX: 0.925,
      minY: 0.825,
      maxY: 0.975
    }
  },
  
  // Collar bands (bottom sections)
  collarBand: {
    left: {
      x: 0.25,
      y: 0.05,
      width: 0.35,
      height: 0.05
    },
    right: {
      x: 0.75,
      y: 0.05,
      width: 0.35,
      height: 0.05
    }
  },
  
  // Buttons area (small circles on the right)
  buttons: {
    x: 0.95,
    y: 0.5,
    radius: 0.02
  }
};

// Helper function to convert UV coordinates to canvas pixel coordinates
export function uvToCanvas(u, v, canvasWidth, canvasHeight) {
  return {
    x: Math.round(u * canvasWidth),
    y: Math.round((1 - v) * canvasHeight) // Invert Y for canvas
  };
}

// Helper function to get the correct region for placing content
export function getUVRegion(side) {
  switch(side) {
    case 'front':
      return UV_REGIONS.front;
    case 'back':
      return UV_REGIONS.back;
    case 'collar':
      return UV_REGIONS.collar;
    case 'leftSleeve':
      return UV_REGIONS.leftSleeve;
    case 'rightSleeve':
      return UV_REGIONS.rightSleeve;
    default:
      return UV_REGIONS.front;
  }
}

// Calculate position for logo/text placement
export function calculatePlacement(region, position = { x: 0.5, y: 0.5 }, scale = 1.0) {
  const actualX = region.bounds.minX + (region.bounds.maxX - region.bounds.minX) * position.x;
  const actualY = region.bounds.minY + (region.bounds.maxY - region.bounds.minY) * position.y;
  
  return {
    x: actualX,
    y: actualY,
    width: region.width * scale,
    height: region.height * scale
  };
}

// Create a UV template overlay for debugging
export function createUVTemplate(canvas, ctx) {
  const width = canvas.width;
  const height = canvas.height;
  
  ctx.strokeStyle = 'rgba(255, 0, 0, 0.3)';
  ctx.lineWidth = 2;
  
  // Draw front panel
  const front = UV_REGIONS.front;
  ctx.strokeRect(
    front.bounds.minX * width,
    front.bounds.minY * height,
    (front.bounds.maxX - front.bounds.minX) * width,
    (front.bounds.maxY - front.bounds.minY) * height
  );
  
  // Draw back panel
  const back = UV_REGIONS.back;
  ctx.strokeRect(
    back.bounds.minX * width,
    back.bounds.minY * height,
    (back.bounds.maxX - back.bounds.minX) * width,
    (back.bounds.maxY - back.bounds.minY) * height
  );
  
  // Label regions
  ctx.fillStyle = 'rgba(255, 0, 0, 0.5)';
  ctx.font = '20px Arial';
  ctx.fillText('FRONT', front.x * width - 30, front.y * height);
  ctx.fillText('BACK', back.x * width - 25, back.y * height);
}