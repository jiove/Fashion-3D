import useConfiguratorStore from '../store/configuratorStore';
import { useState } from 'react';

export function RefinedConfiguratorUI() {
  const [activeTab, setActiveTab] = useState('color');
  const [showColorPicker, setShowColorPicker] = useState(null);
  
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
    resetConfiguration
  } = useConfiguratorStore();

  // Predefined colors
  const colorPresets = [
    '#FFFFFF', '#000000', '#1E3A8A', '#DC2626', '#059669', 
    '#7C3AED', '#F59E0B', '#EC4899', '#6B7280', '#8B4513'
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
      marginBottom: '5px'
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
    colorSwatch: {
      width: '100%',
      aspectRatio: '1',
      borderRadius: '8px',
      border: '2px solid transparent',
      cursor: 'pointer',
      transition: 'all 0.2s',
      position: 'relative'
    },
    colorSwatchActive: {
      borderColor: '#2563eb',
      transform: 'scale(1.1)'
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
    slider: {
      width: '100%',
      marginBottom: '5px'
    },
    sliderValue: {
      fontSize: '12px',
      color: '#6b7280',
      textAlign: 'right'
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
        <h2 style={styles.title}>Polo Configurator</h2>
        <p style={styles.subtitle}>Design your perfect polo shirt</p>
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
          { id: 'color', label: 'Colors' },
          { id: 'logo', label: 'Logos' },
          { id: 'text', label: 'Text' }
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
            <label style={styles.label}>Polo Color</label>
            <div style={styles.colorGrid}>
              {colorPresets.map(color => (
                <div
                  key={color}
                  onClick={() => setBaseColor(color)}
                  style={{
                    ...styles.colorSwatch,
                    backgroundColor: color,
                    border: color === '#FFFFFF' ? '2px solid #e5e7eb' : '2px solid transparent',
                    ...(baseColor === color ? styles.colorSwatchActive : {})
                  }}
                />
              ))}
            </div>
            <input
              type="color"
              value={baseColor}
              onChange={(e) => setBaseColor(e.target.value)}
              style={{ ...styles.input, height: '40px', cursor: 'pointer' }}
            />
          </div>

          <div style={styles.section}>
            <label style={styles.label}>Collar Color</label>
            <div style={styles.colorGrid}>
              {colorPresets.slice(0, 5).map(color => (
                <div
                  key={color}
                  onClick={() => setCollarColor(color)}
                  style={{
                    ...styles.colorSwatch,
                    backgroundColor: color,
                    border: color === '#FFFFFF' ? '2px solid #e5e7eb' : '2px solid transparent',
                    ...(collarColor === color ? styles.colorSwatchActive : {})
                  }}
                />
              ))}
            </div>
          </div>

          <div style={styles.section}>
            <label style={styles.label}>Buttons Color</label>
            <div style={styles.colorGrid}>
              {['#FFFFFF', '#000000', '#C0C0C0', '#FFD700', '#8B4513'].map(color => (
                <div
                  key={color}
                  onClick={() => setButtonsColor(color)}
                  style={{
                    ...styles.colorSwatch,
                    backgroundColor: color,
                    border: color === '#FFFFFF' ? '2px solid #e5e7eb' : '2px solid transparent',
                    ...(buttonsColor === color ? styles.colorSwatchActive : {})
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'logo' && (
        <div>
          <div style={styles.section}>
            <label style={styles.label}>Front Logo</label>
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
                <button
                  onClick={() => setFrontLogo(null)}
                  style={{ ...styles.actionButton, ...styles.secondaryButton }}
                >
                  Remove Logo
                </button>
              </>
            )}
          </div>

          <div style={styles.section}>
            <label style={styles.label}>Back Logo</label>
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
                <button
                  onClick={() => setBackLogo(null)}
                  style={{ ...styles.actionButton, ...styles.secondaryButton }}
                >
                  Remove Logo
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {activeTab === 'text' && (
        <div>
          <div style={styles.section}>
            <label style={styles.label}>Front Text</label>
            <input
              type="text"
              value={frontText}
              onChange={(e) => setFrontText(e.target.value)}
              placeholder="Enter text for front"
              style={styles.input}
              maxLength="20"
            />
          </div>

          <div style={styles.section}>
            <label style={styles.label}>Back Text</label>
            <input
              type="text"
              value={backText}
              onChange={(e) => setBackText(e.target.value)}
              placeholder="Enter text for back"
              style={styles.input}
              maxLength="20"
            />
          </div>

          <div style={styles.section}>
            <label style={styles.label}>Text Size</label>
            <input
              type="range"
              min="24"
              max="72"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              style={styles.slider}
            />
            <div style={styles.sliderValue}>{fontSize}px</div>
          </div>

          <div style={styles.section}>
            <label style={styles.label}>Text Color</label>
            <div style={styles.colorGrid}>
              {['#FFFFFF', '#000000', '#FF0000', '#00FF00', '#0000FF'].map(color => (
                <div
                  key={color}
                  onClick={() => setTextColor(color)}
                  style={{
                    ...styles.colorSwatch,
                    backgroundColor: color,
                    border: color === '#FFFFFF' ? '2px solid #e5e7eb' : '2px solid transparent',
                    ...(textColor === color ? styles.colorSwatchActive : {})
                  }}
                />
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

export default RefinedConfiguratorUI;