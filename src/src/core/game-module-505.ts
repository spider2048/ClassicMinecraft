import * as Babylon from 'babylonjs'
import type { Noa } from 'noa-engine'

interface DynamicRendering {
  makeStandardMaterial(name: string): Babylon.StandardMaterial
  addDynamicMesh(mesh: Babylon.Mesh): void
}

function createCrosshairModule(e: Noa): void {
  const rendering = e.rendering as unknown as DynamicRendering
  const scene = (globalThis as unknown as { scene: Babylon.Scene }).scene
  const mesh = Babylon.MeshBuilder.CreatePlane('crosshair', {
    height: 0.035,
    width: 0.035,
  }, scene)
  mesh.material = rendering.makeStandardMaterial('crosshairMat')
  const material = mesh.material as Babylon.StandardMaterial
  material.diffuseTexture = new Babylon.Texture('assets/textures/crosshair.png', scene)
  const diffuseTexture = material.diffuseTexture
  diffuseTexture.wrapU = Babylon.Constants.TEXTURE_CLAMP_ADDRESSMODE
  diffuseTexture.wrapV = Babylon.Constants.TEXTURE_CLAMP_ADDRESSMODE
  material.emissiveColor = new Babylon.Color3(1, 1, 1)
  diffuseTexture.hasAlpha = true
  material.freeze()
  mesh.position = new Babylon.Vector3(0, 0, 0.8)
  mesh.renderingGroupId = 2
  mesh.parent = scene.activeCamera
  mesh.alwaysSelectAsActiveMesh = true
  rendering.addDynamicMesh(mesh)
}

export default createCrosshairModule
