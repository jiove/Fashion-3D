import { useState, useRef, useEffect } from 'react';

export function PlayfulPositionControl({ 
  position, 
  scale, 
  onPositionChange, 
  onScaleChange,
  label = "Element",
  color = "#2563eb"
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [isPinching, setIsPinching] = useState(false);
  const [initialPinchDistance, setInitialPinchDistance] = useState(0);
  const [initialScale, setInitialScale] = useState(scale);
  const containerRef = useRef(null);
  const ballRef = useRef(null);
  const touchesRef = useRef([]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    // Clamp values between 0 and 1
    const clampedX = Math.max(0, Math.min(1, x));
    const clampedY = Math.max(0, Math.min(1, y));
    
    onPositionChange({ x: clampedX, y: clampedY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    e.preventDefault();
    touchesRef.current = Array.from(e.touches);
    
    if (e.touches.length === 2) {
      // Start pinch gesture
      setIsPinching(true);
      setIsDragging(false);
      
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY
      );
      setInitialPinchDistance(distance);
      setInitialScale(scale);
    } else if (e.touches.length === 1) {
      // Start drag gesture
      setIsDragging(true);
      setIsPinching(false);
    }
  };

  const handleTouchMove = (e) => {
    e.preventDefault();
    
    if (e.touches.length === 2 && isPinching) {
      // Handle pinch gesture for scaling
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const currentDistance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY
      );
      
      if (initialPinchDistance > 0) {
        const pinchScale = currentDistance / initialPinchDistance;
        const newScale = Math.max(0.1, Math.min(1, initialScale * pinchScale));
        onScaleChange(newScale);
      }
      
      // Also update position to center of pinch
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = (touch1.clientX + touch2.clientX) / 2;
        const centerY = (touch1.clientY + touch2.clientY) / 2;
        const x = (centerX - rect.left) / rect.width;
        const y = (centerY - rect.top) / rect.height;
        
        const clampedX = Math.max(0, Math.min(1, x));
        const clampedY = Math.max(0, Math.min(1, y));
        onPositionChange({ x: clampedX, y: clampedY });
      }
    } else if (e.touches.length === 1 && isDragging && !isPinching && containerRef.current) {
      // Handle single touch drag
      const touch = e.touches[0];
      const rect = containerRef.current.getBoundingClientRect();
      const x = (touch.clientX - rect.left) / rect.width;
      const y = (touch.clientY - rect.top) / rect.height;
      
      const clampedX = Math.max(0, Math.min(1, x));
      const clampedY = Math.max(0, Math.min(1, y));
      
      onPositionChange({ x: clampedX, y: clampedY });
    }
  };
  
  const handleTouchEnd = (e) => {
    if (e.touches.length === 0) {
      setIsDragging(false);
      setIsPinching(false);
      setInitialPinchDistance(0);
    } else if (e.touches.length === 1) {
      // Switch from pinch to drag
      setIsPinching(false);
      setIsDragging(true);
    }
  };
  
  // Handle MacBook trackpad pinch zoom
  const handleWheel = (e) => {
    // Check if it's a pinch gesture (ctrl key is pressed on trackpad pinch)
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      e.stopPropagation();
      
      // Calculate new scale based on wheel delta
      const scaleDelta = e.deltaY * -0.01;
      const newScale = Math.max(0.1, Math.min(1, scale + scaleDelta));
      onScaleChange(newScale);
    }
  };

  useEffect(() => {
    if (isDragging || isPinching) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleTouchEnd);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [isDragging, isPinching]);

  const styles = {
    container: {
      marginBottom: '20px'
    },
    label: {
      fontSize: '13px',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '8px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    positionArea: {
      position: 'relative',
      width: '100%',
      height: '200px',
      background: 'linear-gradient(145deg, #f3f4f6 0%, #e5e7eb 100%)',
      borderRadius: '16px',
      border: '2px solid #e5e7eb',
      cursor: isDragging || isPinching ? 'grabbing' : 'grab',
      overflow: 'hidden',
      marginBottom: '16px',
      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.06)',
      touchAction: 'none', // Prevent browser zoom on touch
      userSelect: 'none'
    },
    grid: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      backgroundImage: `
        linear-gradient(0deg, rgba(0,0,0,0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)
      `,
      backgroundSize: '20px 20px',
      pointerEvents: 'none'
    },
    centerLines: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      pointerEvents: 'none'
    },
    verticalLine: {
      position: 'absolute',
      left: '50%',
      top: '0',
      width: '1px',
      height: '100%',
      background: 'rgba(0,0,0,0.1)',
      transform: 'translateX(-50%)'
    },
    horizontalLine: {
      position: 'absolute',
      top: '50%',
      left: '0',
      width: '100%',
      height: '1px',
      background: 'rgba(0,0,0,0.1)',
      transform: 'translateY(-50%)'
    },
    ball: {
      position: 'absolute',
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      background: `radial-gradient(circle at 30% 30%, ${color}, ${color}dd)`,
      border: '3px solid white',
      boxShadow: '0 4px 12px rgba(0,0,0,0.2), 0 0 0 1px rgba(0,0,0,0.1)',
      transform: 'translate(-50%, -50%)',
      transition: isDragging ? 'none' : 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: isDragging || isPinching ? 'grabbing' : 'grab',
      zIndex: 10
    },
    emoji: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      fontSize: '16px',
      pointerEvents: 'none',
      userSelect: 'none'
    },
    coords: {
      position: 'absolute',
      bottom: '8px',
      right: '8px',
      fontSize: '11px',
      color: '#6b7280',
      background: 'rgba(255,255,255,0.9)',
      padding: '4px 8px',
      borderRadius: '4px',
      fontFamily: 'monospace'
    },
    scaleControl: {
      marginBottom: '16px'
    },
    scaleSlider: {
      width: '100%',
      height: '6px',
      borderRadius: '3px',
      background: '#e5e7eb',
      outline: 'none',
      WebkitAppearance: 'none',
      cursor: 'pointer'
    },
    scaleLabels: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '8px',
      fontSize: '11px',
      color: '#6b7280'
    },
    presets: {
      display: 'flex',
      gap: '8px',
      marginBottom: '16px'
    },
    presetButton: {
      padding: '8px 12px',
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '12px',
      color: '#374151',
      cursor: 'pointer',
      transition: 'all 0.2s',
      fontWeight: '500'
    }
  };

  // Preset positions
  const presets = [
    { label: '↖️', pos: { x: 0.25, y: 0.25 } },
    { label: '⬆️', pos: { x: 0.5, y: 0.25 } },
    { label: '↗️', pos: { x: 0.75, y: 0.25 } },
    { label: '⬅️', pos: { x: 0.25, y: 0.5 } },
    { label: '🎯', pos: { x: 0.5, y: 0.5 } },
    { label: '➡️', pos: { x: 0.75, y: 0.5 } },
  ];

  return (
    <div style={styles.container}>
      <label style={styles.label}>
        🎮 {label} Position & Scale
        <span style={{ fontSize: '11px', color: '#6b7280', fontWeight: 'normal' }}>
          (Trackpad: pinch to scale | Mobile: 2 fingers)
        </span>
      </label>
      
      {/* Position Control */}
      <div 
        ref={containerRef}
        style={styles.positionArea}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onWheel={handleWheel}
      >
        {/* Grid */}
        <div style={styles.grid} />
        
        {/* Center lines */}
        <div style={styles.centerLines}>
          <div style={styles.verticalLine} />
          <div style={styles.horizontalLine} />
        </div>
        
        {/* Draggable ball */}
        <div
          ref={ballRef}
          style={{
            ...styles.ball,
            left: `${position.x * 100}%`,
            top: `${position.y * 100}%`,
            transform: isDragging || isPinching
              ? 'translate(-50%, -50%) scale(1.2)' 
              : 'translate(-50%, -50%)'
          }}
        >
          <span style={styles.emoji}>
            {isPinching ? '🤏' : isDragging ? '😊' : '🎯'}
          </span>
        </div>
        
        {/* Coordinates */}
        <div style={styles.coords}>
          X: {Math.round(position.x * 100)}% | Y: {Math.round(position.y * 100)}%
        </div>
      </div>

      {/* Quick Presets */}
      <div style={styles.presets}>
        {presets.map((preset, idx) => (
          <button
            key={idx}
            style={{
              ...styles.presetButton,
              background: position.x === preset.pos.x && position.y === preset.pos.y 
                ? color 
                : 'white',
              color: position.x === preset.pos.x && position.y === preset.pos.y 
                ? 'white' 
                : '#374151',
              borderColor: position.x === preset.pos.x && position.y === preset.pos.y 
                ? color 
                : '#e5e7eb'
            }}
            onClick={() => onPositionChange(preset.pos)}
            onMouseEnter={(e) => {
              if (position.x !== preset.pos.x || position.y !== preset.pos.y) {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.borderColor = color;
              }
            }}
            onMouseLeave={(e) => {
              if (position.x !== preset.pos.x || position.y !== preset.pos.y) {
                e.target.style.transform = 'scale(1)';
                e.target.style.borderColor = '#e5e7eb';
              }
            }}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Scale Control */}
      <div style={styles.scaleControl}>
        <label style={{ ...styles.label, marginBottom: '8px' }}>
          📏 Size: {Math.round(scale * 100)}%
        </label>
        <input
          type="range"
          min="0.1"
          max="1"
          step="0.05"
          value={scale}
          onChange={(e) => onScaleChange(parseFloat(e.target.value))}
          style={{
            ...styles.scaleSlider,
            background: `linear-gradient(to right, ${color} 0%, ${color} ${scale * 100}%, #e5e7eb ${scale * 100}%, #e5e7eb 100%)`
          }}
        />
        <div style={styles.scaleLabels}>
          <span>Small</span>
          <span>Medium</span>
          <span>Large</span>
        </div>
      </div>
    </div>
  );
}

export default PlayfulPositionControl;