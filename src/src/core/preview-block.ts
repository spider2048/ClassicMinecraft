import * as Babylon from 'babylonjs'
import type { Noa } from 'noa-engine'

interface PreviewMaterial extends Babylon.StandardMaterial {
  diffuseTexture: Babylon.Texture | null
  opacityTexture: Babylon.Texture | null
}

interface PreviewMesh {
  material: PreviewMaterial
  _children: PreviewMesh[]
  isVisible: boolean
}

interface MaterialData {
  texture: string
}

interface PreviewRendering {
  _previewMesh?: PreviewMesh
  _scene: Babylon.Scene
}

interface PreviewRegistry {
  _matData: MaterialData[]
}

export interface PreviewBlockModule {
  setBlock(blockId: number): void
}

function createPreviewBlockModule(e: Noa, t: number[]): PreviewBlockModule {
  const i: PreviewBlockModule = {} as PreviewBlockModule
  i.setBlock = function (blockId: number): void {
    const n = t[blockId]
    const r = e.registry.getBlockFaceMaterialAccessor()
    const rendering = e.rendering as unknown as PreviewRendering
    const registry = e.registry as unknown as PreviewRegistry
    if (rendering._previewMesh) {
      let o = r(n, 0)
      let a = registry._matData[o]
      rendering._previewMesh.material.diffuseTexture = new Babylon.Texture(a.texture, rendering._scene, false, true, Babylon.Texture.NEAREST_SAMPLINGMODE)
      rendering._previewMesh.material.diffuseTexture.hasAlpha = true
      const s = rendering._previewMesh._children[0]
      const c = rendering._previewMesh._children[1]
      const u = rendering._previewMesh._children[2]
      const l = rendering._previewMesh._children[3]
      const h = rendering._previewMesh._children[4]
      o = r(n, 1)
      a = registry._matData[o]
      s.material.diffuseTexture = new Babylon.Texture(a.texture, rendering._scene, false, true, Babylon.Texture.NEAREST_SAMPLINGMODE)
      s.material.diffuseTexture.hasAlpha = true
      o = r(n, 4)
      a = registry._matData[o]
      c.material.diffuseTexture = new Babylon.Texture(a.texture, rendering._scene, false, true, Babylon.Texture.NEAREST_SAMPLINGMODE)
      c.material.diffuseTexture.hasAlpha = true
      o = r(n, 5)
      a = registry._matData[o]
      u.material.diffuseTexture = new Babylon.Texture(a.texture, rendering._scene, false, true, Babylon.Texture.NEAREST_SAMPLINGMODE)
      u.material.diffuseTexture.hasAlpha = true
      o = r(n, 2)
      a = registry._matData[o]
      h.material.diffuseTexture = new Babylon.Texture(a.texture, rendering._scene, false, true, Babylon.Texture.NEAREST_SAMPLINGMODE)
      h.material.diffuseTexture.hasAlpha = true
      o = r(n, 3)
      a = registry._matData[o]
      l.material.diffuseTexture = new Babylon.Texture(a.texture, rendering._scene, false, true, Babylon.Texture.NEAREST_SAMPLINGMODE)
      l.material.diffuseTexture.hasAlpha = true
      o = r(n, 1)
      a = registry._matData[o]
      const f = rendering._previewMesh._children[6]
      f.material.diffuseTexture = new Babylon.Texture(a.texture, rendering._scene, false, true, Babylon.Texture.NEAREST_SAMPLINGMODE)
      f.material.diffuseTexture.hasAlpha = true
      f.material.opacityTexture = f.material.diffuseTexture
      rendering._previewMesh.material.opacityTexture = rendering._previewMesh.material.diffuseTexture
      s.material.opacityTexture = s.material.diffuseTexture
      c.material.opacityTexture = c.material.diffuseTexture
      u.material.opacityTexture = u.material.diffuseTexture
      l.material.opacityTexture = l.material.diffuseTexture
      h.material.opacityTexture = h.material.diffuseTexture
      if (n == 8 || n == 5 || n == 6 || n == 15 || n == 16) {
        rendering._previewMesh.isVisible = false
        s.isVisible = false
        c.isVisible = false
        u.isVisible = false
        l.isVisible = false
        h.isVisible = false
        f.isVisible = true
      } else {
        rendering._previewMesh.isVisible = true
        s.isVisible = true
        c.isVisible = true
        u.isVisible = true
        l.isVisible = true
        h.isVisible = true
        f.isVisible = false
      }
    }
  }
  return i
}

export default createPreviewBlockModule
