import { useState } from 'react';
import useConfiguratorStore from '../store/configuratorStore';
import { PlayfulPositionControl } from './PlayfulPositionControl';

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;
document.head.appendChild(style);

export function MultiLogoManager({ side = 'front' }) {
  const [selectedLogoId, setSelectedLogoId] = useState(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  
  const {
    frontLogos,
    backLogos,
    addFrontLogo,
    addBackLogo,
    removeFrontLogo,
    removeBackLogo,
    updateFrontLogo,
    updateBackLogo
  } = useConfiguratorStore();
  
  const logos = side === 'front' ? frontLogos : backLogos;
  const addLogo = side === 'front' ? addFrontLogo : addBackLogo;
  const removeLogo = side === 'front' ? removeFrontLogo : removeBackLogo;
  const updateLogo = side === 'front' ? updateFrontLogo : updateBackLogo;
  
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newLogo = addLogo(e.target.result);
          // Auto-select the newly added logo
          if (newLogo && newLogo.id) {
            setSelectedLogoId(newLogo.id);
          }
        };
        reader.readAsDataURL(file);
      }
    });
  };
  
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(true);
  };
  
  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(false);
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    files.forEach(file => {
      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newLogo = addLogo(e.target.result);
          if (newLogo && newLogo.id) {
            setSelectedLogoId(newLogo.id);
          }
        };
        reader.readAsDataURL(file);
      }
    });
  };
  
  const selectedLogo = logos.find(logo => logo.id === selectedLogoId);
  
  // Sample logos for quick testing
  const sampleLogos = [
    { 
      name: 'Nike', 
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/1200px-Logo_NIKE.svg.png' 
    },
    { 
      name: 'Adidas', 
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Adidas_Logo.svg/2560px-Adidas_Logo.svg.png' 
    },
    { 
      name: 'Puma', 
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Puma_logo.svg/2560px-Puma_logo.svg.png' 
    }
  ];
  
  const handleSampleLogo = (logoUrl) => {
    if (logos.length < 5) {
      const newLogo = addLogo(logoUrl);
      if (newLogo && newLogo.id) {
        setSelectedLogoId(newLogo.id);
      }
    }
  };
  
  const styles = {
    container: {
      padding: '20px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      marginBottom: '20px'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    title: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#1f2937',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    uploadButton: {
      padding: '10px 16px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'transform 0.2s'
    },
    hiddenInput: {
      display: 'none'
    },
    logosList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      marginBottom: '20px'
    },
    logoItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px',
      background: '#f9fafb',
      borderRadius: '8px',
      border: '2px solid transparent',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    logoItemSelected: {
      borderColor: '#667eea',
      background: '#f0f4ff'
    },
    logoPreview: {
      width: '60px',
      height: '60px',
      objectFit: 'contain',
      borderRadius: '6px',
      background: 'white',
      padding: '4px',
      border: '1px solid #e5e7eb'
    },
    logoInfo: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    },
    logoLabel: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#374151'
    },
    logoDetails: {
      fontSize: '12px',
      color: '#6b7280'
    },
    removeButton: {
      padding: '8px',
      background: '#ef4444',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '18px',
      lineHeight: '1',
      transition: 'all 0.2s'
    },
    emptyState: {
      textAlign: 'center',
      padding: '40px 20px',
      color: '#6b7280',
      fontSize: '14px'
    },
    controls: {
      marginTop: '20px',
      padding: '20px',
      background: '#f9fafb',
      borderRadius: '8px'
    },
    controlsTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '12px'
    }
  };
  
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>
          {side === 'front' ? '👔' : '🔙'} {side === 'front' ? 'Front' : 'Back'} Logos
          <span style={{ 
            fontSize: '14px', 
            color: logos.length === 0 ? '#ef4444' : logos.length < 5 ? '#f59e0b' : '#22c55e', 
            fontWeight: 'bold',
            marginLeft: '8px'
          }}>
            {logos.length}/5
          </span>
        </h3>
        <label 
          style={{
            ...styles.uploadButton,
            opacity: logos.length >= 5 ? 0.5 : 1,
            cursor: logos.length >= 5 ? 'not-allowed' : 'pointer',
            background: logos.length >= 5 
              ? '#9ca3af' 
              : logos.length === 0 
                ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          }}
        >
          <span>{logos.length === 0 ? '🎯' : '➕'}</span>
          {logos.length === 0 ? 'Add First Logo' : `Add Logo #${logos.length + 1}`}
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileUpload}
            style={styles.hiddenInput}
            disabled={logos.length >= 5}
          />
        </label>
      </div>
      
      {/* Drag & Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        style={{
          padding: '20px',
          marginBottom: '16px',
          border: `2px dashed ${isDraggingOver ? '#667eea' : '#e5e7eb'}`,
          borderRadius: '12px',
          background: isDraggingOver ? '#f0f4ff' : '#fafafa',
          textAlign: 'center',
          transition: 'all 0.3s',
          cursor: 'pointer'
        }}
      >
        <div style={{ fontSize: '32px', marginBottom: '8px' }}>
          {isDraggingOver ? '📥' : '📤'}
        </div>
        <p style={{ 
          fontSize: '14px', 
          color: isDraggingOver ? '#667eea' : '#6b7280',
          fontWeight: isDraggingOver ? '600' : '400'
        }}>
          {isDraggingOver 
            ? 'Drop your logos here!' 
            : logos.length === 0 
              ? '📌 Drag & drop your first logo here'
              : `📌 Add more logos (${5 - logos.length} slots available)`}
        </p>
        <p style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}>
          You can add multiple logos - each with individual position & size!
        </p>
      </div>
      
      {/* Quick Add Sample Logos */}
      {logos.length < 5 && (
        <div style={{
          marginBottom: '16px',
          padding: '12px',
          background: '#f0f9ff',
          borderRadius: '8px',
          border: '1px solid #bae6fd'
        }}>
          <p style={{ fontSize: '12px', color: '#0369a1', marginBottom: '8px', fontWeight: '600' }}>
            🚀 Quick Start - Try Sample Logos:
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {sampleLogos.map((sample) => (
              <button
                key={sample.name}
                onClick={() => handleSampleLogo(sample.url)}
                style={{
                  padding: '6px 12px',
                  background: 'white',
                  border: '1px solid #e0e7ff',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#667eea';
                  e.target.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'white';
                  e.target.style.color = 'black';
                }}
              >
                ⚡ {sample.name}
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* Current Logos List */}
      {logos.length > 0 && (
        <>
          <div style={{ 
            marginBottom: '12px', 
            padding: '8px 12px', 
            background: '#e0f2fe',
            borderRadius: '6px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span style={{ fontSize: '13px', color: '#0369a1', fontWeight: '600' }}>
              ✅ {logos.length} logo{logos.length > 1 ? 's' : ''} added
            </span>
            {logos.length < 5 && (
              <label
                style={{
                  padding: '4px 12px',
                  background: '#22c55e',
                  color: 'white',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  border: 'none'
                }}
              >
                ➕ Add Another Logo
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
              </label>
            )}
          </div>
          
          <div style={styles.logosList}>
            {logos.map((logo, index) => (
            <div
              key={logo.id}
              style={{
                ...styles.logoItem,
                ...(selectedLogoId === logo.id ? styles.logoItemSelected : {}),
                animation: 'slideIn 0.3s ease-out'
              }}
              onClick={() => setSelectedLogoId(logo.id)}
              onMouseEnter={(e) => {
                if (selectedLogoId !== logo.id) {
                  e.currentTarget.style.borderColor = '#e5e7eb';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedLogoId !== logo.id) {
                  e.currentTarget.style.borderColor = 'transparent';
                  e.currentTarget.style.transform = 'translateX(0)';
                }
              }}
            >
              <img src={logo.url} alt="Logo" style={styles.logoPreview} />
              <div style={styles.logoInfo}>
                <div style={styles.logoLabel}>Logo {index + 1}</div>
                <div style={styles.logoDetails}>
                  Pos: {Math.round(logo.position.x * 100)}%, {Math.round(logo.position.y * 100)}%
                  {' | '}
                  Scale: {Math.round(logo.scale * 100)}%
                </div>
              </div>
              <button
                style={styles.removeButton}
                onClick={(e) => {
                  e.stopPropagation();
                  if (selectedLogoId === logo.id) {
                    setSelectedLogoId(null);
                  }
                  removeLogo(logo.id);
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.1)';
                  e.target.style.background = '#dc2626';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.background = '#ef4444';
                }}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
        </>
      )}
      
      {selectedLogo && (
        <div style={styles.controls}>
          <div style={styles.controlsTitle}>
            📍 Adjust Logo {logos.findIndex(l => l.id === selectedLogoId) + 1}
          </div>
          <PlayfulPositionControl
            position={selectedLogo.position}
            scale={selectedLogo.scale}
            onPositionChange={(pos) => updateLogo(selectedLogo.id, { position: pos })}
            onScaleChange={(scale) => updateLogo(selectedLogo.id, { scale })}
            label={`Logo ${logos.findIndex(l => l.id === selectedLogoId) + 1}`}
            color="#667eea"
          />
        </div>
      )}
    </div>
  );
}

export default MultiLogoManager;