import * as Babylon from 'babylonjs'
import type { Noa } from 'noa-engine'

interface DynamicRendering {
  getScene(): Babylon.Scene
  makeStandardMaterial(name: string): Babylon.StandardMaterial
  addDynamicMesh(mesh: Babylon.Mesh): void
}

type CloudMesh = Babylon.Mesh & {
  material: Babylon.StandardMaterial & { diffuseTexture: Babylon.Texture }
}

function createCloudMeshModule(e: Noa): CloudMesh {
  const rendering = e.rendering as unknown as DynamicRendering
  const scene = rendering.getScene()
  const plane = Babylon.MeshBuilder.CreatePlane('plane', {
    height: 2000,
    width: 2000,
  }, scene)
  plane.material = rendering.makeStandardMaterial('cloudMat')
  const material = plane.material as Babylon.StandardMaterial
  const diffuseTexture = new Babylon.Texture('assets/textures/clouds.png', scene, true, true, Babylon.Texture.NEAREST_SAMPLINGMODE)
  material.diffuseTexture = diffuseTexture
  diffuseTexture.anisotropicFilteringLevel = 8
  material.emissiveColor = new Babylon.Color3(1, 1, 1)
  material.backFaceCulling = false
  material.disableLighting = true
  plane.rotation.x = -Math.PI / 2
  plane.position = new Babylon.Vector3(0, 68, 0)
  rendering.addDynamicMesh(plane)
  return plane as CloudMesh
}

export default createCloudMeshModule
