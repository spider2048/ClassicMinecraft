import * as Babylon from 'babylonjs'
import type { Noa } from 'noa-engine'

interface SceneProvider {
  getScene(): Babylon.Scene
}

function createSelectionMeshModule(e: Noa): Babylon.Mesh {
  const scene = (e.rendering as unknown as SceneProvider).getScene()
  const quarterPi = Math.PI * 0.25
  const plane1 = Babylon.Mesh.CreatePlane('plane1', 1, scene)
  const plane2 = Babylon.Mesh.CreatePlane('plane2', 1, scene)
  plane1.rotation.y = quarterPi
  plane2.rotation.y = Math.PI + quarterPi
  const plane3 = Babylon.Mesh.CreatePlane('plane3', 1, scene)
  const plane4 = Babylon.Mesh.CreatePlane('plane4', 1, scene)
  plane3.rotation.y = -Math.PI * 0.5 + quarterPi
  plane4.rotation.y = Math.PI * 0.5 + quarterPi
  plane1.position = new Babylon.Vector3(0, 0.5, 0)
  plane2.position = new Babylon.Vector3(0, 0.5, 0)
  plane3.position = new Babylon.Vector3(0, 0.5, 0)
  plane4.position = new Babylon.Vector3(0, 0.5, 0)
  return Babylon.Mesh.MergeMeshes([plane1, plane2, plane3, plane4])!
}

export default createSelectionMeshModule
