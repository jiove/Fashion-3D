import useConfiguratorStore from '../store/configuratorStore';
import { useState } from 'react';
import { PlayfulPositionControl } from './PlayfulPositionControl';

export function PlayfulConfiguratorUI() {
  const [activeTab, setActiveTab] = useState('color');
  
  const {
    baseColor,
    setBaseColor,
    frontLogo,
    setFrontLogo,
    backLogo,
    setBackLogo,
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
          <div style={styles.section}>
            <label style={styles.label}>📍 Front Logo</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileUpload(e, setFrontLogo)}
              style={styles.fileInput}
              id="front-logo-upload"
            />
            <label htmlFor="front-logo-upload" style={styles.uploadButton}>
              📤 Upload Front Logo
            </label>
            {frontLogo && (
              <>
                <img src={frontLogo} style={styles.preview} alt="Front Logo" />
                <PlayfulPositionControl
                  position={frontLogoPosition}
                  scale={frontLogoScale}
                  onPositionChange={setFrontLogoPosition}
                  onScaleChange={setFrontLogoScale}
                  label="Front Logo"
                  color="#667eea"
                />
                <button
                  onClick={() => setFrontLogo(null)}
                  style={{ ...styles.actionButton, ...styles.secondaryButton }}
                >
                  🗑️ Remove Logo
                </button>
              </>
            )}
          </div>

          <div style={styles.section}>
            <label style={styles.label}>📍 Back Logo</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileUpload(e, setBackLogo)}
              style={styles.fileInput}
              id="back-logo-upload"
            />
            <label htmlFor="back-logo-upload" style={styles.uploadButton}>
              📤 Upload Back Logo
            </label>
            {backLogo && (
              <>
                <img src={backLogo} style={styles.preview} alt="Back Logo" />
                <PlayfulPositionControl
                  position={backLogoPosition}
                  scale={backLogoScale}
                  onPositionChange={setBackLogoPosition}
                  onScaleChange={setBackLogoScale}
                  label="Back Logo"
                  color="#764ba2"
                />
                <button
                  onClick={() => setBackLogo(null)}
                  style={{ ...styles.actionButton, ...styles.secondaryButton }}
                >
                  🗑️ Remove Logo
                </button>
              </>
            )}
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