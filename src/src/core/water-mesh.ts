import * as Babylon from 'babylonjs'
import type { Noa } from 'noa-engine'

interface SceneProvider {
  getScene(): Babylon.Scene
}

function createWaterMeshModule(e: Noa): Babylon.Mesh {
  const scene = (e.rendering as unknown as SceneProvider).getScene()
  const plane = Babylon.Mesh.CreatePlane('plane1', 1, scene)
  plane.rotation.x = -Math.PI * 0.5
  plane.position = new Babylon.Vector3(0, 0.9299999999999999, 0)
  return Babylon.Mesh.MergeMeshes([plane])!
}

export default createWaterMeshModule
