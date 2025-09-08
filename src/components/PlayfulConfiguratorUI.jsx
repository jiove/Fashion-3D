import useConfiguratorStore from '../store/configuratorStore';
import { useState } from 'react';
import { PlayfulPositionControl } from './PlayfulPositionControl';

export function PlayfulConfiguratorUI() {
  const [activeTab, setActiveTab] = useState('color');
  const [selectedFrontLogoId, setSelectedFrontLogoId] = useState(null);
  const [selectedBackLogoId, setSelectedBackLogoId] = useState(null);
  
  const {
    baseColor,
    setBaseColor,
    frontLogo,
    setFrontLogo,
    backLogo,
    setBackLogo,
    frontLogos,
    backLogos,
    addFrontLogo,
    addBackLogo,
    removeFrontLogo,
    removeBackLogo,
    updateFrontLogo,
    updateBackLogo,
    frontText,
    setFrontText,
    backText,
    setBackText,
    collarColor,
    setCollarColor,
    buttonsColor,
    setButtonsColor,
    textColor,
    setTextColor,
    fontSize,
    setFontSize,
    currentSide,
    setCurrentSide,
    resetConfiguration,
    // Position and scale states
    frontLogoPosition,
    setFrontLogoPosition,
    frontLogoScale,
    setFrontLogoScale,
    backLogoPosition,
    setBackLogoPosition,
    backLogoScale,
    setBackLogoScale,
    frontTextPosition,
    setFrontTextPosition,
    frontTextScale,
    setFrontTextScale,
    backTextPosition,
    setBackTextPosition,
    backTextScale,
    setBackTextScale
  } = useConfiguratorStore();

  // Predefined colors with emojis
  const colorPresets = [
    { color: '#FFFFFF', emoji: '⚪' },
    { color: '#000000', emoji: '⚫' },
    { color: '#1E3A8A', emoji: '🔵' },
    { color: '#DC2626', emoji: '🔴' },
    { color: '#059669', emoji: '🟢' },
    { color: '#7C3AED', emoji: '🟣' },
    { color: '#F59E0B', emoji: '🟡' },
    { color: '#EC4899', emoji: '💗' },
    { color: '#6B7280', emoji: '🔘' },
    { color: '#8B4513', emoji: '🟤' }
  ];

  const handleFileUpload = (e, setter) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setter(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const styles = {
    container: {
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      height: '100%',
      overflowY: 'auto',
      background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)'
    },
    header: {
      marginBottom: '25px',
      borderBottom: '2px solid #e5e7eb',
      paddingBottom: '15px'
    },
    title: {
      fontSize: '22px',
      fontWeight: '700',
      color: '#111827',
      marginBottom: '5px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    subtitle: {
      fontSize: '13px',
      color: '#6b7280'
    },
    viewToggle: {
      display: 'flex',
      gap: '8px',
      marginBottom: '20px',
      padding: '4px',
      background: '#f3f4f6',
      borderRadius: '10px'
    },
    viewButton: {
      flex: 1,
      padding: '10px',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s',
      background: 'transparent',
      color: '#6b7280'
    },
    viewButtonActive: {
      background: 'white',
      color: '#111827',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    },
    tabs: {
      display: 'flex',
      gap: '4px',
      marginBottom: '20px',
      borderBottom: '1px solid #e5e7eb'
    },
    tab: {
      padding: '12px 16px',
      border: 'none',
      background: 'transparent',
      color: '#6b7280',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      borderBottom: '2px solid transparent',
      transition: 'all 0.2s'
    },
    tabActive: {
      color: '#2563eb',
      borderBottomColor: '#2563eb'
    },
    section: {
      marginBottom: '20px'
    },
    label: {
      display: 'block',
      fontSize: '13px',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '8px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    colorGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: '8px',
      marginBottom: '15px'
    },
    colorButton: {
      width: '100%',
      aspectRatio: '1',
      borderRadius: '12px',
      border: '2px solid transparent',
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      background: 'white',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    colorButtonActive: {
      borderColor: '#2563eb',
      transform: 'scale(1.1)',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
    },
    input: {
      width: '100%',
      padding: '10px 12px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '14px',
      transition: 'all 0.2s',
      outline: 'none'
    },
    fileInput: {
      display: 'none'
    },
    uploadButton: {
      width: '100%',
      padding: '12px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s',
      marginBottom: '10px'
    },
    preview: {
      width: '100%',
      height: '80px',
      borderRadius: '8px',
      objectFit: 'contain',
      background: '#f9fafb',
      padding: '10px',
      marginBottom: '10px'
    },
    actionButton: {
      width: '100%',
      padding: '12px',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s',
      marginBottom: '8px'
    },
    primaryButton: {
      background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
      color: 'white'
    },
    secondaryButton: {
      background: '#f3f4f6',
      color: '#374151'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>
          <span>👕</span> Polo Configurator
        </h2>
        <p style={styles.subtitle}>Design your perfect polo shirt with fun controls!</p>
      </div>
      
      {/* View Toggle */}
      <div style={styles.viewToggle}>
        <button
          onClick={() => setCurrentSide('front')}
          style={{
            ...styles.viewButton,
            ...(currentSide === 'front' ? styles.viewButtonActive : {})
          }}
        >
          👔 Front View
        </button>
        <button
          onClick={() => setCurrentSide('back')}
          style={{
            ...styles.viewButton,
            ...(currentSide === 'back' ? styles.viewButtonActive : {})
          }}
        >
          🔄 Back View
        </button>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        {[
          { id: 'color', label: '🎨 Colors' },
          { id: 'logo', label: '🖼️ Logos' },
          { id: 'text', label: '✏️ Text' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              ...styles.tab,
              ...(activeTab === tab.id ? styles.tabActive : {})
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'color' && (
        <div>
          <div style={styles.section}>
            <label style={styles.label}>🎨 Polo Color</label>
            <div style={styles.colorGrid}>
              {colorPresets.map(({ color, emoji }) => (
                <button
                  key={color}
                  onClick={() => setBaseColor(color)}
                  style={{
                    ...styles.colorButton,
                    backgroundColor: color,
                    border: color === '#FFFFFF' ? '2px solid #e5e7eb' : '2px solid transparent',
                    ...(baseColor === color ? styles.colorButtonActive : {})
                  }}
                  title={color}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div style={styles.section}>
            <label style={styles.label}>👔 Collar Color</label>
            <div style={styles.colorGrid}>
              {colorPresets.slice(0, 5).map(({ color, emoji }) => (
                <button
                  key={color}
                  onClick={() => setCollarColor(color)}
                  style={{
                    ...styles.colorButton,
                    backgroundColor: color,
                    border: color === '#FFFFFF' ? '2px solid #e5e7eb' : '2px solid transparent',
                    ...(collarColor === color ? styles.colorButtonActive : {})
                  }}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div style={styles.section}>
            <label style={styles.label}>🔘 Buttons Color</label>
            <div style={styles.colorGrid}>
              {[
                { color: '#FFFFFF', emoji: '⚪' },
                { color: '#000000', emoji: '⚫' },
                { color: '#C0C0C0', emoji: '🔘' },
                { color: '#FFD700', emoji: '🟡' },
                { color: '#8B4513', emoji: '🟤' }
              ].map(({ color, emoji }) => (
                <button
                  key={color}
                  onClick={() => setButtonsColor(color)}
                  style={{
                    ...styles.colorButton,
                    backgroundColor: color,
                    border: color === '#FFFFFF' ? '2px solid #e5e7eb' : '2px solid transparent',
                    ...(buttonsColor === color ? styles.colorButtonActive : {})
                  }}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'logo' && (
        <div>
          {/* Front Logos Section */}
          <div style={styles.section}>
            <label style={styles.label}>
              👔 Front Logos 
              <span style={{ 
                fontSize: '12px', 
                color: frontLogos.length === 0 ? '#ef4444' : '#22c55e',
                marginLeft: '8px' 
              }}>
                ({frontLogos.length}/5)
              </span>
            </label>
            
            {/* Add Logo Button */}
            {frontLogos.length < 5 && (
              <>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        const newLogo = addFrontLogo(event.target.result);
                        if (newLogo && newLogo.id) {
                          setSelectedFrontLogoId(newLogo.id);
                        }
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  style={styles.fileInput}
                  id="front-logo-add"
                />
                <label htmlFor="front-logo-add" style={{
                  ...styles.uploadButton,
                  background: frontLogos.length === 0 
                    ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                }}>
                  {frontLogos.length === 0 ? '🎯 Add First Logo' : `➕ Add Logo #${frontLogos.length + 1}`}
                </label>
              </>
            )}
            
            {/* Logo Layers List */}
            {frontLogos.map((logo, index) => (
              <div
                key={logo.id}
                style={{
                  padding: '12px',
                  background: selectedFrontLogoId === logo.id ? '#e0e7ff' : '#f9fafb',
                  borderRadius: '8px',
                  marginBottom: '10px',
                  border: selectedFrontLogoId === logo.id ? '2px solid #667eea' : '2px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onClick={() => setSelectedFrontLogoId(logo.id)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img 
                    src={logo.url} 
                    style={{ 
                      width: '50px', 
                      height: '50px', 
                      objectFit: 'contain',
                      background: 'white',
                      borderRadius: '4px',
                      padding: '4px'
                    }} 
                    alt={`Logo ${index + 1}`} 
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                      Logo {index + 1}
                    </div>
                    <div style={{ fontSize: '11px', color: '#6b7280' }}>
                      Pos: {Math.round(logo.position.x * 100)}%, {Math.round(logo.position.y * 100)}% | Scale: {Math.round(logo.scale * 100)}%
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFrontLogo(logo.id);
                      if (selectedFrontLogoId === logo.id) {
                        setSelectedFrontLogoId(null);
                      }
                    }}
                    style={{
                      padding: '6px',
                      background: '#ef4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '16px'
                    }}
                  >
                    🗑️
                  </button>
                </div>
                
                {/* Controls for selected logo */}
                {selectedFrontLogoId === logo.id && (
                  <div style={{ marginTop: '10px' }}>
                    <PlayfulPositionControl
                      position={logo.position}
                      scale={logo.scale}
                      onPositionChange={(pos) => updateFrontLogo(logo.id, { position: pos })}
                      onScaleChange={(scale) => updateFrontLogo(logo.id, { scale })}
                      label={`Logo ${index + 1}`}
                      color="#667eea"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Back Logos Section */}
          <div style={styles.section}>
            <label style={styles.label}>
              🔙 Back Logos
              <span style={{ 
                fontSize: '12px', 
                color: backLogos.length === 0 ? '#ef4444' : '#22c55e',
                marginLeft: '8px' 
              }}>
                ({backLogos.length}/5)
              </span>
            </label>
            
            {/* Add Logo Button */}
            {backLogos.length < 5 && (
              <>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        const newLogo = addBackLogo(event.target.result);
                        if (newLogo && newLogo.id) {
                          setSelectedBackLogoId(newLogo.id);
                        }
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  style={styles.fileInput}
                  id="back-logo-add"
                />
                <label htmlFor="back-logo-add" style={{
                  ...styles.uploadButton,
                  background: backLogos.length === 0 
                    ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                }}>
                  {backLogos.length === 0 ? '🎯 Add First Logo' : `➕ Add Logo #${backLogos.length + 1}`}
                </label>
              </>
            )}
            
            {/* Logo Layers List */}
            {backLogos.map((logo, index) => (
              <div
                key={logo.id}
                style={{
                  padding: '12px',
                  background: selectedBackLogoId === logo.id ? '#e0e7ff' : '#f9fafb',
                  borderRadius: '8px',
                  marginBottom: '10px',
                  border: selectedBackLogoId === logo.id ? '2px solid #667eea' : '2px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onClick={() => setSelectedBackLogoId(logo.id)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img 
                    src={logo.url} 
                    style={{ 
                      width: '50px', 
                      height: '50px', 
                      objectFit: 'contain',
                      background: 'white',
                      borderRadius: '4px',
                      padding: '4px'
                    }} 
                    alt={`Logo ${index + 1}`} 
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                      Logo {index + 1}
                    </div>
                    <div style={{ fontSize: '11px', color: '#6b7280' }}>
                      Pos: {Math.round(logo.position.x * 100)}%, {Math.round(logo.position.y * 100)}% | Scale: {Math.round(logo.scale * 100)}%
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeBackLogo(logo.id);
                      if (selectedBackLogoId === logo.id) {
                        setSelectedBackLogoId(null);
                      }
                    }}
                    style={{
                      padding: '6px',
                      background: '#ef4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '16px'
                    }}
                  >
                    🗑️
                  </button>
                </div>
                
                {/* Controls for selected logo */}
                {selectedBackLogoId === logo.id && (
                  <div style={{ marginTop: '10px' }}>
                    <PlayfulPositionControl
                      position={logo.position}
                      scale={logo.scale}
                      onPositionChange={(pos) => updateBackLogo(logo.id, { position: pos })}
                      onScaleChange={(scale) => updateBackLogo(logo.id, { scale })}
                      label={`Logo ${index + 1}`}
                      color="#764ba2"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'text' && (
        <div>
          <div style={styles.section}>
            <label style={styles.label}>📝 Front Text</label>
            <input
              type="text"
              value={frontText}
              onChange={(e) => setFrontText(e.target.value)}
              placeholder="Enter text for front"
              style={styles.input}
              maxLength="20"
            />
            {frontText && (
              <PlayfulPositionControl
                position={frontTextPosition}
                scale={frontTextScale}
                onPositionChange={setFrontTextPosition}
                onScaleChange={setFrontTextScale}
                label="Front Text"
                color="#059669"
              />
            )}
          </div>

          <div style={styles.section}>
            <label style={styles.label}>📝 Back Text</label>
            <input
              type="text"
              value={backText}
              onChange={(e) => setBackText(e.target.value)}
              placeholder="Enter text for back"
              style={styles.input}
              maxLength="20"
            />
            {backText && (
              <PlayfulPositionControl
                position={backTextPosition}
                scale={backTextScale}
                onPositionChange={setBackTextPosition}
                onScaleChange={setBackTextScale}
                label="Back Text"
                color="#dc2626"
              />
            )}
          </div>

          <div style={styles.section}>
            <label style={styles.label}>🎨 Text Color</label>
            <div style={styles.colorGrid}>
              {colorPresets.slice(0, 5).map(({ color, emoji }) => (
                <button
                  key={color}
                  onClick={() => setTextColor(color)}
                  style={{
                    ...styles.colorButton,
                    backgroundColor: color,
                    border: color === '#FFFFFF' ? '2px solid #e5e7eb' : '2px solid transparent',
                    ...(textColor === color ? styles.colorButtonActive : {})
                  }}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #e5e7eb' }}>
        <button
          onClick={() => {
            const canvas = document.querySelector('canvas');
            if (canvas) {
              canvas.toBlob((blob) => {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `polo-design-${Date.now()}.png`;
                a.click();
                URL.revokeObjectURL(url);
              });
            }
          }}
          style={{ ...styles.actionButton, ...styles.primaryButton }}
        >
          💾 Save Design
        </button>
        
        <button
          onClick={resetConfiguration}
          style={{ ...styles.actionButton, ...styles.secondaryButton }}
        >
          🔄 Reset All
        </button>
      </div>
    </div>
  );
}

export default PlayfulConfiguratorUI;