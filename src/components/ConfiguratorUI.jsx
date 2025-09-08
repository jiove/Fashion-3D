import useConfiguratorStore from '../store/configuratorStore';
import { ColorPicker } from './ColorPicker';
import { FilePicker } from './FilePicker';
import { TextInput } from './TextInput';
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
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            View Side
          </label>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentSide('front')}
              className={`flex-1 py-2 px-4 rounded-lg transition-colors ${
                currentSide === 'front'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Front
            </button>
            <button
              onClick={() => setCurrentSide('back')}
              className={`flex-1 py-2 px-4 rounded-lg transition-colors ${
                currentSide === 'back'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Back
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 px-3 rounded-md transition-all ${
                activeTab === tab.id
                  ? 'bg-white shadow-sm'
                  : 'hover:bg-gray-50'
              }`}
            >
              <span className="text-lg mr-1">{tab.icon}</span>
              <span className="text-sm">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-4">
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
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Font Size
                </label>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full"
                />
                <span className="text-sm text-gray-600">{fontSize}px</span>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Font Family
                </label>
                <select
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              <p className="text-sm text-gray-600">
                Upload a seamless texture to apply to the entire shirt
              </p>
            </>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 space-y-2">
          <button
            onClick={handleScreenshot}
            className="w-full py-2 px-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            📸 Take Screenshot
          </button>
          <button
            onClick={handleExport}
            className="w-full py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            💾 Export Configuration
          </button>
          <button
            onClick={resetConfiguration}
            className="w-full py-2 px-4 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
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
    </div>
  );
}