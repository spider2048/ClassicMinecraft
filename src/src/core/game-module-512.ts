import * as Babylon from 'babylonjs'
import type { Noa } from 'noa-engine'
import createSteveMeshModule, { type SteveTorsoMesh } from './game-module-195.ts'

interface RenderingWithScene {
  _scene: Babylon.Scene
  addDynamicMesh(mesh: Babylon.AbstractMesh): void
}

interface EntityManager {
  add(
    position: [number, number, number],
    width: number,
    height: number,
    mesh: SteveTorsoMesh,
    up: [number, number, number],
    collision: boolean,
    collisionResponse: boolean,
  ): number
  addComponent(entity: number, component: unknown): void
  removeComponent(entity: number, component: unknown): void
  setPosition(entity: number, x: number, y: number, z: number): void
  getPosition(entity: number): number[]
  names: {
    mesh: unknown
    position: unknown
    physics: unknown
    collideTerrain: unknown
  }
}

interface DynamicTextureMaterial {
  diffuseTexture: Babylon.DynamicTexture
}

interface TickEmitter {
  removeListener(event: string, listener: (delta: number) => void): void
}

export interface RemotePlayer {
  name: string
  id: number
  noa_id: number
  mesh: SteveTorsoMesh
  walking: boolean
  tick(delta: number): void
  setPosition(x: number, y: number, z: number): void
  setRotation(x: number, y: number, z: number): void
  getPosition(): number[]
  getRotation(): Babylon.Vector3
  remove(): void
}

export default function createRemotePlayerModule(
  engine: Noa,
  x: number,
  y: number,
  z: number,
  name: string,
  id: number,
): RemotePlayer {
  const rendering = engine.rendering as unknown as RenderingWithScene
  const entities = engine.entities as unknown as EntityManager
  const mesh = createSteveMeshModule(engine)
  const entityId = entities.add([x, y, z], 0.8, 1.8, mesh, [0, 1, 0], true, false)
  entities.addComponent(entityId, entities.names.collideTerrain)

  const DynamicTextureWithInvertY = Babylon.DynamicTexture as unknown as new (
    name: string,
    options: { width: number; height: number },
    scene: Babylon.Scene,
    generateMipMaps: boolean,
    invertY: boolean,
    samplingMode: number,
  ) => Babylon.DynamicTexture
  const labelTexture = new DynamicTextureWithInvertY(
    name,
    { width: 256, height: 32 },
    rendering._scene,
    true,
    false,
    Babylon.Texture.NEAREST_SAMPLINGMODE,
  )
  labelTexture.hasAlpha = true
  labelTexture.getAlphaFromRGB = true
  const context = labelTexture.getContext()
  context.font = '24px Minecraft'
  context.textBaseline = 'alphabetic'
  context.textAlign = 'center'
  context.fillStyle = 'rgb(63,63,63)'
  context.fillText(name, 130, 22)
  context.fillStyle = 'rgb(255,255,255)'
  context.fillText(name, 128, 20)
  labelTexture.update()

  const label = Babylon.MeshBuilder.CreatePlane(name, { height: 0.16, width: 1.28 }, rendering._scene)
  label.material = (globalThis as unknown as { noa: Noa }).noa.rendering.makeStandardMaterial(name + 'Mat')
  const labelMaterial = label.material as unknown as DynamicTextureMaterial
  labelMaterial.diffuseTexture = labelTexture
  label.parent = mesh
  labelMaterial.diffuseTexture.anisotropicFilteringLevel = 0
  label.billboardMode = Babylon.Mesh.BILLBOARDMODE_Y
  label.position = new Babylon.Vector3(0, 1.05, 0)
  rendering.addDynamicMesh(label)

  let player!: RemotePlayer | null
  player = {
    name,
    id,
    noa_id: entityId,
    mesh,
    walking: false,
    tick(delta: number): void {
      mesh.walking = player!.walking
      mesh.animate(delta)
    },
    setPosition(x: number, y: number, z: number): void {
      entities.setPosition(player!.noa_id, x, y, z)
    },
    setRotation(x: number, y: number, z: number): void {
      mesh.rotation.x = x
      mesh.rotation.y = y
      mesh.rotation.z = z
    },
    getPosition(): number[] {
      return entities.getPosition(player!.noa_id)
    },
    getRotation(): Babylon.Vector3 {
      return mesh.rotation
    },
    remove(): void {
      entities.removeComponent(player!.noa_id, entities.names.mesh)
      entities.removeComponent(player!.noa_id, entities.names.position)
      entities.removeComponent(player!.noa_id, entities.names.physics)
      entities.removeComponent(player!.noa_id, entities.names.collideTerrain)
      ;(engine as unknown as TickEmitter).removeListener('tick', player!.tick)
      player = null
    },
  }
  engine.on('tick', player.tick)
  return player
}
