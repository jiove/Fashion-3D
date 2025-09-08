import { create } from 'zustand';

const useConfiguratorStore = create((set) => ({
  // Stato configurazione
  baseColor: '#007ACC',
  frontLogo: null, // Legacy single logo support
  backLogo: null, // Legacy single logo support
  frontLogos: [], // New: Array of front logos with positions and scales
  backLogos: [], // New: Array of back logos with positions and scales
  frontText: '',
  backText: '',
  sleeveText: '',
  collarColor: '#ffffff',
  buttonsColor: '#000000',
  textColor: '#ffffff',
  fontSize: 48,
  fontFamily: 'Arial',
  
  // Logo positioning and scaling (for legacy single logo)
  frontLogoPosition: { x: 0.5, y: 0.4 },
  frontLogoScale: 0.25,
  backLogoPosition: { x: 0.5, y: 0.4 },
  backLogoScale: 0.25,
  
  // Text positioning and scaling
  frontTextPosition: { x: 0.5, y: 0.65 },
  frontTextScale: 1.0,
  backTextPosition: { x: 0.5, y: 0.65 },
  backTextScale: 1.0,
  
  // Texture state
  fabricTexture: null,
  normalMap: null,
  roughnessMap: null,
  
  // Edit mode
  currentSide: 'front',
  editMode: 'color',
  
  // Canvas settings
  canvasWidth: 1024,
  canvasHeight: 1024,
  
  // Actions
  setBaseColor: (color) => set({ baseColor: color }),
  setFrontLogo: (logo) => set({ frontLogo: logo }),
  setBackLogo: (logo) => set({ backLogo: logo }),
  setFrontText: (text) => set({ frontText: text }),
  setBackText: (text) => set({ backText: text }),
  setSleeveText: (text) => set({ sleeveText: text }),
  setCollarColor: (color) => set({ collarColor: color }),
  setButtonsColor: (color) => set({ buttonsColor: color }),
  setTextColor: (color) => set({ textColor: color }),
  setFontSize: (size) => set({ fontSize: size }),
  setFontFamily: (family) => set({ fontFamily: family }),
  setFabricTexture: (texture) => set({ fabricTexture: texture }),
  setCurrentSide: (side) => set({ currentSide: side }),
  setEditMode: (mode) => set({ editMode: mode }),
  
  // Multiple logos actions
  addFrontLogo: (logo) => {
    const newLogo = {
      id: Date.now() + Math.random(), // More unique ID
      url: logo,
      position: { x: 0.5, y: 0.4 },
      scale: 0.25
    };
    set((state) => ({
      frontLogos: [...state.frontLogos, newLogo]
    }));
    return newLogo;
  },
  addBackLogo: (logo) => {
    const newLogo = {
      id: Date.now() + Math.random(), // More unique ID
      url: logo,
      position: { x: 0.5, y: 0.4 },
      scale: 0.25
    };
    set((state) => ({
      backLogos: [...state.backLogos, newLogo]
    }));
    return newLogo;
  },
  removeFrontLogo: (id) => set((state) => ({
    frontLogos: state.frontLogos.filter(logo => logo.id !== id)
  })),
  removeBackLogo: (id) => set((state) => ({
    backLogos: state.backLogos.filter(logo => logo.id !== id)
  })),
  updateFrontLogo: (id, updates) => set((state) => ({
    frontLogos: state.frontLogos.map(logo =>
      logo.id === id ? { ...logo, ...updates } : logo
    )
  })),
  updateBackLogo: (id, updates) => set((state) => ({
    backLogos: state.backLogos.map(logo =>
      logo.id === id ? { ...logo, ...updates } : logo
    )
  })),
  
  // Logo positioning actions
  setFrontLogoPosition: (position) => set({ frontLogoPosition: position }),
  setFrontLogoScale: (scale) => set({ frontLogoScale: scale }),
  setBackLogoPosition: (position) => set({ backLogoPosition: position }),
  setBackLogoScale: (scale) => set({ backLogoScale: scale }),
  
  // Text positioning actions
  setFrontTextPosition: (position) => set({ frontTextPosition: position }),
  setFrontTextScale: (scale) => set({ frontTextScale: scale }),
  setBackTextPosition: (position) => set({ backTextPosition: position }),
  setBackTextScale: (scale) => set({ backTextScale: scale }),
  
  // Reset configuration
  resetConfiguration: () => set({
    baseColor: '#007ACC',
    frontLogo: null,
    backLogo: null,
    frontLogos: [],
    backLogos: [],
    frontText: '',
    backText: '',
    sleeveText: '',
    collarColor: '#ffffff',
    buttonsColor: '#000000',
    textColor: '#ffffff',
    fontSize: 48,
    fontFamily: 'Arial',
    fabricTexture: null,
    normalMap: null,
    roughnessMap: null,
    frontLogoPosition: { x: 0.5, y: 0.4 },
    frontLogoScale: 0.25,
    backLogoPosition: { x: 0.5, y: 0.4 },
    backLogoScale: 0.25,
    frontTextPosition: { x: 0.5, y: 0.65 },
    frontTextScale: 1.0,
    backTextPosition: { x: 0.5, y: 0.65 },
    backTextScale: 1.0,
  }),
  
  // Export configuration
  exportConfiguration: () => {
    const state = useConfiguratorStore.getState();
    return {
      baseColor: state.baseColor,
      collarColor: state.collarColor,
      buttonsColor: state.buttonsColor,
      frontLogo: state.frontLogo,
      backLogo: state.backLogo,
      frontText: state.frontText,
      backText: state.backText,
      sleeveText: state.sleeveText,
      textColor: state.textColor,
      fontSize: state.fontSize,
      fontFamily: state.fontFamily,
      fabricTexture: state.fabricTexture,
      frontLogoPosition: state.frontLogoPosition,
      frontLogoScale: state.frontLogoScale,
      backLogoPosition: state.backLogoPosition,
      backLogoScale: state.backLogoScale,
      frontTextPosition: state.frontTextPosition,
      frontTextScale: state.frontTextScale,
      backTextPosition: state.backTextPosition,
      backTextScale: state.backTextScale,
    };
  }
}));

export default useConfiguratorStore;