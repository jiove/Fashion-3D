import { create } from 'zustand';

const useConfiguratorStore = create((set) => ({
  // Stato configurazione
  baseColor: '#007ACC',
  frontLogo: null,
  backLogo: null,
  frontText: '',
  backText: '',
  sleeveText: '',
  collarColor: '#ffffff',
  buttonsColor: '#000000',
  textColor: '#ffffff',
  fontSize: 48,
  fontFamily: 'Arial',
  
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
  
  // Reset configuration
  resetConfiguration: () => set({
    baseColor: '#007ACC',
    frontLogo: null,
    backLogo: null,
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
    };
  }
}));

export default useConfiguratorStore;