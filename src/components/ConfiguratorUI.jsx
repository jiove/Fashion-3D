import useConfiguratorStore from '../store/configuratorStore';
import { ColorPicker } from './ColorPicker';
import { FilePicker } from './FilePicker';
import { TextInput } from './TextInput';
import { MultiLogoManager } from './MultiLogoManager';
import { useState } from 'react';

export function ConfiguratorUI() {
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
    sleeveText,
    setSleeveText,
    collarColor,
    setCollarColor,
    buttonsColor,
    setButtonsColor,
    textColor,
    setTextColor,
    fontSize,
    setFontSize,
    fontFamily,
    setFontFamily,
    fabricTexture,
    setFabricTexture,
    currentSide,
    setCurrentSide,
    resetConfiguration,
    exportConfiguration
  } = useConfiguratorStore();

  const handleExport = () => {
    const config = exportConfiguration();
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'polo-configuration.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleScreenshot = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'polo-design.png';
        a.click();
        URL.revokeObjectURL(url);
      });
    }
  };

  const tabs = [
    { id: 'color', label: 'Colors', icon: '🎨' },
    { id: 'logo', label: 'Logos', icon: '🖼️' },
    { id: 'text', label: 'Text', icon: '✏️' },
    { id: 'texture', label: 'Texture', icon: '🌟' }
  ];

  return (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '24px' }}>Polo Shirt Configurator</h2>
        
        {/* View Toggle */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
            View Side
          </label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setCurrentSide('front')}
              style={{
                flex: 1,
                padding: '8px 16px',
                borderRadius: '8px',
                transition: 'all 0.3s',
                background: currentSide === 'front' ? '#3b82f6' : '#e5e7eb',
                color: currentSide === 'front' ? 'white' : '#374151',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Front
            </button>
            <button
              onClick={() => setCurrentSide('back')}
              style={{
                flex: 1,
                padding: '8px 16px',
                borderRadius: '8px',
                transition: 'all 0.3s',
                background: currentSide === 'back' ? '#3b82f6' : '#e5e7eb',
                color: currentSide === 'back' ? 'white' : '#374151',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Back
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', background: '#f3f4f6', borderRadius: '8px', padding: '4px' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1,
                padding: '8px 12px',
                borderRadius: '6px',
                transition: 'all 0.2s',
                background: activeTab === tab.id ? 'white' : 'transparent',
                boxShadow: activeTab === tab.id ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}
            >
              <span style={{ fontSize: '18px' }}>{tab.icon}</span>
              <span style={{ fontSize: '14px' }}>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {activeTab === 'color' && (
            <>
              <ColorPicker
                label="Base Color"
                color={baseColor}
                onChange={setBaseColor}
              />
              <ColorPicker
                label="Collar Color"
                color={collarColor}
                onChange={setCollarColor}
              />
              <ColorPicker
                label="Buttons Color"
                color={buttonsColor}
                onChange={setButtonsColor}
              />
              <ColorPicker
                label="Text Color"
                color={textColor}
                onChange={setTextColor}
              />
            </>
          )}

          {activeTab === 'logo' && (
            <>
              {/* Multiple Logos Manager - Main Feature */}
              <MultiLogoManager side="front" />
              <MultiLogoManager side="back" />
            </>
          )}

          {activeTab === 'text' && (
            <>
              <TextInput
                label="Front Text"
                value={frontText}
                onChange={setFrontText}
                placeholder="Enter front text"
              />
              <TextInput
                label="Back Text"
                value={backText}
                onChange={setBackText}
                placeholder="Enter back text"
              />
              <TextInput
                label="Sleeve Text"
                value={sleeveText}
                onChange={setSleeveText}
                placeholder="Enter sleeve text"
              />
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151' }}>
                  Font Size
                </label>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
                <span style={{ fontSize: '14px', color: '#6b7280' }}>{fontSize}px</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151' }}>
                  Font Family
                </label>
                <select
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    outline: 'none',
                    fontSize: '14px'
                  }}
                >
                  <option value="Arial">Arial</option>
                  <option value="Times New Roman">Times New Roman</option>
                  <option value="Courier New">Courier New</option>
                  <option value="Georgia">Georgia</option>
                  <option value="Verdana">Verdana</option>
                  <option value="Impact">Impact</option>
                </select>
              </div>
            </>
          )}

          {activeTab === 'texture' && (
            <>
              <FilePicker
                label="Custom Fabric Texture"
                value={fabricTexture}
                onChange={setFabricTexture}
              />
              <p style={{ fontSize: '14px', color: '#6b7280' }}>
                Upload a seamless texture to apply to the entire shirt
              </p>
            </>
          )}
        </div>

        {/* Action Buttons */}
        <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button
            onClick={handleScreenshot}
            style={{
              width: '100%',
              padding: '8px 16px',
              background: '#10b981',
              color: 'white',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.background = '#059669'}
            onMouseLeave={(e) => e.target.style.background = '#10b981'}
          >
            📸 Take Screenshot
          </button>
          <button
            onClick={handleExport}
            style={{
              width: '100%',
              padding: '8px 16px',
              background: '#3b82f6',
              color: 'white',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.background = '#2563eb'}
            onMouseLeave={(e) => e.target.style.background = '#3b82f6'}
          >
            💾 Export Configuration
          </button>
          <button
            onClick={resetConfiguration}
            style={{
              width: '100%',
              padding: '8px 16px',
              background: '#6b7280',
              color: 'white',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.background = '#4b5563'}
            onMouseLeave={(e) => e.target.style.background = '#6b7280'}
          >
            🔄 Reset All
          </button>
          {process.env.NODE_ENV === 'development' && (
            <button
              onClick={() => window.toggleUVDebug && window.toggleUVDebug()}
              className="w-full py-2 px-4 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
            >
              🔍 Toggle UV Debug
            </button>
          )}
        </div>
    </div>
  );
}