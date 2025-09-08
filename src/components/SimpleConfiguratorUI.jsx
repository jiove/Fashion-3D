import useConfiguratorStore from '../store/configuratorStore';
import { ColorPicker } from './ColorPicker';
import { FilePicker } from './FilePicker';
import { TextInput } from './TextInput';
import { useState } from 'react';

export function SimpleConfiguratorUI() {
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
    currentSide,
    setCurrentSide,
    resetConfiguration
  } = useConfiguratorStore();

  const buttonStyle = {
    padding: '10px 20px',
    margin: '5px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
    transition: 'all 0.3s'
  };

  const activeButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#3b82f6',
    color: 'white'
  };

  const inactiveButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#e5e7eb',
    color: '#374151'
  };

  const tabs = [
    { id: 'color', label: 'Colors', icon: '🎨' },
    { id: 'logo', label: 'Logos', icon: '🖼️' },
    { id: 'text', label: 'Text', icon: '✏️' }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#1f2937' }}>
        Polo Configurator
      </h2>
      
      {/* View Toggle */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '8px', color: '#374151' }}>
          View Side
        </label>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setCurrentSide('front')}
            style={currentSide === 'front' ? activeButtonStyle : inactiveButtonStyle}
          >
            Front
          </button>
          <button
            onClick={() => setCurrentSide('back')}
            style={currentSide === 'back' ? activeButtonStyle : inactiveButtonStyle}
          >
            Back
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '20px', backgroundColor: '#f3f4f6', padding: '4px', borderRadius: '8px' }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1,
              padding: '8px',
              border: 'none',
              borderRadius: '6px',
              backgroundColor: activeTab === tab.id ? 'white' : 'transparent',
              cursor: 'pointer',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              boxShadow: activeTab === tab.id ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
              transition: 'all 0.2s'
            }}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{ marginBottom: '20px' }}>
        {activeTab === 'color' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
          </div>
        )}

        {activeTab === 'logo' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <FilePicker
              label="Front Logo"
              value={frontLogo}
              onChange={setFrontLogo}
            />
            <FilePicker
              label="Back Logo"
              value={backLogo}
              onChange={setBackLogo}
            />
          </div>
        )}

        {activeTab === 'text' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '24px' }}>
        <button
          onClick={() => {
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
          }}
          style={{
            ...buttonStyle,
            backgroundColor: '#10b981',
            color: 'white',
            width: '100%'
          }}
        >
          📸 Screenshot
        </button>
        
        <button
          onClick={resetConfiguration}
          style={{
            ...buttonStyle,
            backgroundColor: '#6b7280',
            color: 'white',
            width: '100%'
          }}
        >
          🔄 Reset
        </button>
      </div>
    </div>
  );
}

export default SimpleConfiguratorUI;