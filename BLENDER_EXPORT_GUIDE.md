# Blender Export Guide for Polo Shirt GLB

## Preparazione UV Map Corretta

### 1. Verifica e Creazione UV Map

```python
# Script Python per Blender - Salva come prepare_polo_uv.py
import bpy
import bmesh

def prepare_polo_shirt_uv():
    obj = bpy.context.active_object
    
    if obj and obj.type == 'MESH':
        # Assicurati che ci sia almeno una UV map
        if not obj.data.uv_layers:
            obj.data.uv_layers.new(name="UVMap")
        
        # IMPORTANTE: Imposta come active render
        obj.data.uv_layers[0].active_render = True
        
        # Entra in Edit Mode
        bpy.ops.object.mode_set(mode='EDIT')
        
        # Seleziona tutto
        bpy.ops.mesh.select_all(action='SELECT')
        
        # Smart UV Project con parametri ottimali
        bpy.ops.uv.smart_project(
            angle_limit=1.0472,  # 60 gradi
            island_margin=0.02,
            area_weight=1.0,
            correct_aspect=True
        )
        
        # Pack islands per ottimizzare spazio
        bpy.ops.uv.pack_islands(margin=0.01)
        
        bpy.ops.object.mode_set(mode='OBJECT')
        
        print("UV Map prepared successfully!")
    else:
        print("Please select a mesh object")

prepare_polo_shirt_uv()
```

### 2. Separazione Materiali per Parti

Per avere controllo separato su colletto e bottoni:

1. **In Edit Mode:**
   - Seleziona i vertici del colletto
   - Premi `P` > "Separate by Selection"
   - Ripeti per i bottoni

2. **Assegna Materiali:**
   - Corpo principale: `Material.Body`
   - Colletto: `Material.Collar`
   - Bottoni: `Material.Buttons`

### 3. Export UV Layout (per riferimento)

1. In Edit Mode con tutto selezionato
2. UV Editor > UV > Export UV Layout
3. Salva come `polo_uv_template.png`
4. Usa questa immagine come guida per posizionare loghi

## Export Settings Corretti per Three.js

### Settings Critici per GLB Export:

```python
# Script per export automatico
import bpy

def export_for_threejs(filepath):
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format='GLB',
        
        # Geometry
        export_texcoords=True,  # CRITICO: Esporta UV
        export_normals=True,
        export_tangents=True,
        
        # Materials
        export_materials='EXPORT',
        
        # Transform
        export_yup=True,  # Y-up per glTF standard
        
        # Optimization
        export_apply=True,  # Applica modificatori
        export_animations=False,  # No animazioni se non necessarie
        
        # Compression
        export_draco_mesh_compression_enable=False  # Disabilita per debug
    )

export_for_threejs("/path/to/polo_shirt.glb")
```

## Problemi Comuni e Soluzioni

### Problema: Texture non si applica in Three.js

**Causa:** UV map non marcata come "Active Render"

**Soluzione:**
```python
bpy.context.object.data.uv_layers[0].active_render = True
```

### Problema: Texture appare capovolta

**Causa:** Differenza coordinate tra Blender e Three.js

**Soluzione in Three.js:**
```javascript
texture.flipY = false;  // SEMPRE per modelli GLB
```

### Problema: Logo appare in posizione sbagliata

**Causa:** UV islands non organizzate logicamente

**Soluzione:**
1. In UV Editor, organizza manualmente:
   - Fronte: metà sinistra della texture
   - Retro: metà destra della texture
   - Maniche: parte superiore

### Problema: Parti del modello non hanno UV

**Causa:** Mesh non unwrappata completamente

**Soluzione:**
```python
# Verifica UV per ogni parte
for obj in bpy.data.objects:
    if obj.type == 'MESH':
        if not obj.data.uv_layers:
            print(f"WARNING: {obj.name} has no UV map!")
```

## Test del Modello

### 1. Test in Blender

1. Applica una texture a scacchiera:
   - Shader Editor > Add > Texture > Checker Texture
   - Collega a Base Color
   - Verifica distorsioni

### 2. Test con Texture Personalizzata

Crea una texture di test con scritte:
- "FRONT" sul fronte
- "BACK" sul retro
- "LEFT" e "RIGHT" sulle maniche

### 3. Verifica in Three.js

```javascript
// Debug UV in console
gltf.scene.traverse((child) => {
  if (child.isMesh) {
    const hasUV = child.geometry.attributes.uv;
    console.log(`${child.name}: UV=${hasUV ? 'Yes' : 'No'}`);
  }
});
```

## Workflow Ottimale

1. **Modellazione:**
   - Mantieni topologia pulita
   - Evita n-gons (usa solo quad e triangoli)

2. **UV Mapping:**
   - Mark seams lungo cuciture naturali
   - Unwrap con margini sufficienti
   - Organizza islands logicamente

3. **Export:**
   - Verifica "Active Render" UV
   - Export come GLB (non glTF separato)
   - Test immediato in visualizzatore GLB

4. **Debug in Three.js:**
   - Console log per verificare UV
   - Test con texture semplice prima
   - Poi aggiungi complessità gradualmente

## Dimensioni Texture Consigliate

- **Base texture:** 2048x2048 per qualità alta
- **Logo/Decal:** 512x512 o 1024x1024
- **Mobile:** Riduci a 1024x1024 per performance

## Script Completo di Preparazione

```python
import bpy
import os

class PoloShirtPreparer:
    def __init__(self):
        self.obj = bpy.context.active_object
        
    def prepare_all(self):
        if not self.obj or self.obj.type != 'MESH':
            print("Select a mesh object!")
            return
            
        self.create_uv_map()
        self.separate_parts()
        self.assign_materials()
        self.export_uv_layout()
        
    def create_uv_map(self):
        if not self.obj.data.uv_layers:
            self.obj.data.uv_layers.new(name="UVMap")
        self.obj.data.uv_layers[0].active_render = True
        
        bpy.ops.object.mode_set(mode='EDIT')
        bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.uv.smart_project()
        bpy.ops.object.mode_set(mode='OBJECT')
        
    def separate_parts(self):
        # Implementa separazione colletto e bottoni
        pass
        
    def assign_materials(self):
        # Crea materiali per ogni parte
        mat_body = bpy.data.materials.new(name="Body")
        mat_collar = bpy.data.materials.new(name="Collar")
        mat_buttons = bpy.data.materials.new(name="Buttons")
        
        # Assegna al mesh
        self.obj.data.materials.append(mat_body)
        
    def export_uv_layout(self):
        bpy.ops.object.mode_set(mode='EDIT')
        bpy.ops.uv.export_layout(
            filepath=os.path.expanduser("~/Desktop/polo_uv_layout.png"),
            size=(2048, 2048)
        )
        bpy.ops.object.mode_set(mode='OBJECT')

# Esegui
preparer = PoloShirtPreparer()
preparer.prepare_all()
```

## Note Finali

- **SEMPRE** verifica UV map prima di export
- **SEMPRE** usa `texture.flipY = false` in Three.js per GLB
- **SEMPRE** clona materiali in Three.js prima di modificarli
- **MAI** assumere che UV sia presente - verifica sempre

Con questa guida dovresti riuscire a preparare correttamente il modello per il configuratore!