# Polo Shirt 3D Configurator

Un configuratore 3D avanzato per personalizzare polo shirt combinando le migliori caratteristiche di due progetti open source.

## 🚀 Avvio Rapido

```bash
# Installa dipendenze
npm install

# Avvia in modalità sviluppo
npm run dev

# Build per produzione
npm run build
```

Apri http://localhost:5174 nel browser.

## ✨ Funzionalità

- **Cambio Colore Dinamico**: Personalizza colore base, colletto e bottoni
- **Aggiunta Loghi**: Upload e posizionamento loghi fronte/retro
- **Testo Personalizzato**: Aggiungi testo con font e dimensioni personalizzabili
- **Texture UV Map**: Applica texture complete al tessuto
- **Vista 3D Interattiva**: Rotazione e zoom del modello
- **Export Configurazione**: Salva e carica configurazioni

## 🎨 Come Usare

1. **Cambio Colore**: 
   - Clicca sulla tab "Colors"
   - Seleziona il colore desiderato per ogni parte

2. **Aggiunta Logo**:
   - Vai alla tab "Logos"
   - Carica immagine PNG/JPG
   - Il logo apparirà automaticamente sul modello

3. **Testo Personalizzato**:
   - Tab "Text" 
   - Inserisci il testo desiderato
   - Regola dimensione e font

4. **Texture Completa**:
   - Tab "Texture"
   - Carica una texture seamless
   - Verrà applicata all'intera polo

## 🔧 Risoluzione Problemi

### Texture Non Si Applica

**Problema**: Il logo o la texture non appare sul modello.

**Soluzioni**:
1. Verifica che il modello GLB abbia UV map corrette
2. Controlla la console per errori
3. Assicurati che `texture.flipY = false` sia impostato

### Modello Non Si Carica

**Problema**: Il modello 3D non appare.

**Soluzioni**:
1. Verifica che il file GLB sia in `public/models/`
2. Controlla il percorso nel componente `PoloShirtModel`
3. Apri Developer Tools per vedere errori

## 📝 Preparazione Modello in Blender

Vedi [BLENDER_EXPORT_GUIDE.md](BLENDER_EXPORT_GUIDE.md) per istruzioni dettagliate.

## 🛠️ Tecnologie Utilizzate

- React Three Fiber
- Three.js
- Zustand
- Fabric.js
- Tailwind CSS

## 📄 Licenza

MIT

## 🤝 Basato su

- [david3dworld/shirt-configuarator](https://github.com/david3dworld/shirt-configuarator)
- [afilahkle/3D-Clothing-Configurator](https://github.com/afilahkle/3D-Clothing-Configurator)
