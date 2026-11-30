import * as Babylon from 'babylonjs'
import type { Noa } from 'noa-engine'
import createWaterTextureModule from './water-texture.ts'

interface SoundRendering {
  flatMaterial: Babylon.StandardMaterial
  addDynamicMesh(mesh: Babylon.Mesh): void
}

interface SoundEngine {
  worldSize: number
  waterLevel: number
  rendering: SoundRendering
}

function scaleUVs(mesh: Babylon.Mesh, uScale: number, vScale: number): void {
  const uvs = mesh.getVerticesData(Babylon.VertexBuffer.UVKind)!
  const count = uvs.length
  if (uScale !== 1) {
    for (let index = 0; index < count; index += 2) {
      uvs[index] *= uScale
    }
  }
  if (vScale !== 1) {
    for (let index = 1; index < count; index += 2) {
      uvs[index] *= vScale
    }
  }
  mesh.setVerticesData(Babylon.VertexBuffer.UVKind, uvs)
}

export default function registerSoundsModule(engine: Noa, chunkSize: number): void {
  const game = engine as unknown as SoundEngine
  const scene = (globalThis as unknown as { scene: Babylon.Scene }).scene

  let width = game.worldSize * 4
  let height = game.worldSize * 1 + chunkSize * 2
  const bedrockPlaneA = Babylon.MeshBuilder.CreatePlane('bedrock', {
    height: height,
    width: width,
  }, scene)
  const bedrockMaterialA = game.rendering.flatMaterial.clone('bedrockMat') as Babylon.StandardMaterial
  const bedrockTextureA = new Babylon.Texture(
    'assets/textures/bedrock.png',
    scene,
    true,
    true,
    Babylon.Texture.NEAREST_SAMPLINGMODE,
  )
  bedrockMaterialA.diffuseTexture = bedrockTextureA
  bedrockTextureA.anisotropicFilteringLevel = 1
  bedrockTextureA.uScale = width
  bedrockTextureA.vScale = height
  bedrockMaterialA.diffuseColor = new Babylon.Color3(0.6, 0.6, 0.6)
  bedrockPlaneA.rotation.x = Math.PI / 2
  bedrockPlaneA.position = new Babylon.Vector3(
    -width * 0.5 - chunkSize,
    game.waterLevel - 1,
    height * 0.5 - chunkSize,
  )
  bedrockPlaneA.material = bedrockMaterialA
  game.rendering.addDynamicMesh(bedrockPlaneA)
  const bedrockPlaneB = Babylon.MeshBuilder.CreatePlane('bedrock', {
    height: height,
    width: width,
  }, scene)
  bedrockPlaneB.position = new Babylon.Vector3(
    game.worldSize + width * 0.5 + chunkSize,
    game.waterLevel - 1,
    height * 0.5 - chunkSize,
  )
  bedrockPlaneB.material = bedrockMaterialA
  bedrockPlaneB.rotation.x = Math.PI / 2
  game.rendering.addDynamicMesh(bedrockPlaneB)

  width = game.worldSize * 9 + chunkSize * 2
  height = game.worldSize * 4
  const bedrockPlaneC = Babylon.MeshBuilder.CreatePlane('bedrock', {
    height: height,
    width: width,
  }, scene)
  const bedrockMaterialB = game.rendering.flatMaterial.clone('bedrockMat') as Babylon.StandardMaterial
  const bedrockTextureB = new Babylon.Texture(
    'assets/textures/bedrock.png',
    scene,
    true,
    true,
    Babylon.Texture.NEAREST_SAMPLINGMODE,
  )
  bedrockMaterialB.diffuseTexture = bedrockTextureB
  bedrockTextureB.anisotropicFilteringLevel = 1
  bedrockTextureB.uScale = width
  bedrockTextureB.vScale = height
  bedrockMaterialB.diffuseColor = new Babylon.Color3(0.6, 0.6, 0.6)
  bedrockPlaneC.rotation.x = Math.PI / 2
  bedrockPlaneC.position = new Babylon.Vector3(
    game.worldSize * 0.5,
    game.waterLevel - 1,
    -height * 0.5 - chunkSize,
  )
  bedrockPlaneC.material = bedrockMaterialB
  game.rendering.addDynamicMesh(bedrockPlaneC)
  const bedrockPlaneD = Babylon.MeshBuilder.CreatePlane('bedrock', {
    height: height,
    width: width,
  }, scene)
  bedrockPlaneD.position = new Babylon.Vector3(
    game.worldSize * 0.5,
    game.waterLevel - 1,
    game.worldSize * 1 + height * 0.5 + chunkSize,
  )
  bedrockPlaneD.material = bedrockMaterialB
  bedrockPlaneD.rotation.x = Math.PI / 2
  game.rendering.addDynamicMesh(bedrockPlaneD)

  width = game.worldSize * 4
  height = game.worldSize * 1 + chunkSize * 2
  const waterTexture = createWaterTextureModule(engine)
  const waterPlaneA = Babylon.MeshBuilder.CreatePlane('water', {
    height: height,
    width: width,
  }, scene)
  scaleUVs(waterPlaneA, width, height)
  const waterMaterialA = game.rendering.flatMaterial.clone('waterMat') as Babylon.StandardMaterial
  waterMaterialA.alpha = 0.85
  waterMaterialA.diffuseTexture = waterTexture.texture
  waterMaterialA.useAlphaFromDiffuseTexture = true
  waterMaterialA.backFaceCulling = false
  waterPlaneA.rotation.x = Math.PI / 2
  waterPlaneA.position = new Babylon.Vector3(
    -width * 0.5 - chunkSize,
    game.waterLevel + 1 - 0.07,
    height * 0.5 - chunkSize,
  )
  waterPlaneA.material = waterMaterialA
  game.rendering.addDynamicMesh(waterPlaneA)
  const waterPlaneB = Babylon.MeshBuilder.CreatePlane('water', {
    height: height,
    width: width,
  }, scene)
  scaleUVs(waterPlaneB, width, height)
  waterPlaneB.position = new Babylon.Vector3(
    game.worldSize + width * 0.5 + chunkSize,
    game.waterLevel + 1 - 0.07,
    height * 0.5 - chunkSize,
  )
  waterPlaneB.material = waterMaterialA
  waterPlaneB.rotation.x = Math.PI / 2
  game.rendering.addDynamicMesh(waterPlaneB)

  width = game.worldSize * 9 + chunkSize * 2
  height = game.worldSize * 4
  const waterPlaneC = Babylon.MeshBuilder.CreatePlane('water', {
    height: height,
    width: width,
  }, scene)
  scaleUVs(waterPlaneC, width, height)
  const waterMaterialB = game.rendering.flatMaterial.clone('waterMat') as Babylon.StandardMaterial
  waterMaterialB.alpha = 0.85
  waterMaterialB.diffuseTexture = waterTexture.texture
  waterMaterialB.useAlphaFromDiffuseTexture = true
  waterMaterialB.diffuseTexture!.anisotropicFilteringLevel = 1
  waterMaterialB.backFaceCulling = false
  waterPlaneC.rotation.x = Math.PI / 2
  waterPlaneC.position = new Babylon.Vector3(
    game.worldSize * 0.5,
    game.waterLevel + 1 - 0.07,
    -height * 0.5 - chunkSize,
  )
  waterPlaneC.material = waterMaterialB
  game.rendering.addDynamicMesh(waterPlaneC)
  const waterPlaneD = Babylon.MeshBuilder.CreatePlane('water', {
    height: height,
    width: width,
  }, scene)
  scaleUVs(waterPlaneD, width, height)
  waterPlaneD.position = new Babylon.Vector3(
    game.worldSize * 0.5,
    game.waterLevel + 1 - 0.07,
    game.worldSize * 1 + height * 0.5 + chunkSize,
  )
  waterPlaneD.material = waterMaterialB
  waterPlaneD.rotation.x = Math.PI / 2
  game.rendering.addDynamicMesh(waterPlaneD)
}
