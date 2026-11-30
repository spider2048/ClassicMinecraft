import * as Babylon from 'babylonjs'
import type { Noa } from 'noa-engine'

export interface SteveTorsoMesh extends Babylon.Mesh {
  walking: boolean
  animate(delta: number): void
}

interface RenderingWithScene {
  _scene: Babylon.Scene
}

export default function createSteveMeshModule(engine: Noa): SteveTorsoMesh {
  const scene = (engine.rendering as unknown as RenderingWithScene)._scene

  const headMaterial = new Babylon.StandardMaterial('head', scene)
  let texture = new Babylon.Texture(
    'assets/textures/stevehead.png',
    scene,
    true,
    false,
    Babylon.Texture.NEAREST_SAMPLINGMODE,
  )
  headMaterial.diffuseTexture = texture
  headMaterial.specularColor = new Babylon.Color3(0, 0, 0)
  let faceUVs: Babylon.Vector4[] = new Array(6)
  for (let o = 0; o < 6; o++) {
    faceUVs[o] = new Babylon.Vector4(o / 8, 0, (o + 1) / 8, 1)
  }
  const head = Babylon.MeshBuilder.CreateBox('head', {
    width: 0.45,
    height: 0.45,
    depth: 0.45,
    faceUV: faceUVs,
  }, scene)
  head.material = headMaterial
  head.rotate(Babylon.Axis.Y, Math.PI, Babylon.Space.WORLD)

  const torsoMaterial = new Babylon.StandardMaterial('torso', scene)
  texture = new Babylon.Texture(
    'assets/textures/stevetorso.png',
    scene,
    true,
    false,
    Babylon.Texture.NEAREST_SAMPLINGMODE,
  )
  torsoMaterial.diffuseTexture = texture
  torsoMaterial.specularColor = new Babylon.Color3(0, 0, 0)
  faceUVs = new Array(6)
  for (let o = 0; o < 6; o++) {
    faceUVs[o] = new Babylon.Vector4(o / 8, 0, (o + 1) / 8, 1)
  }
  const torso = Babylon.MeshBuilder.CreateBox('torso', {
    width: 0.45,
    height: 0.675,
    depth: 0.225,
    faceUV: faceUVs,
  }, scene) as SteveTorsoMesh
  torso.material = torsoMaterial

  const armMaterial = new Babylon.StandardMaterial('arm', scene)
  texture = new Babylon.Texture(
    'assets/textures/stevearm.png',
    scene,
    true,
    false,
    Babylon.Texture.NEAREST_SAMPLINGMODE,
  )
  armMaterial.diffuseTexture = texture
  armMaterial.specularColor = new Babylon.Color3(0, 0, 0)
  faceUVs = new Array(6)
  for (let o = 0; o < 6; o++) {
    faceUVs[o] = new Babylon.Vector4(o / 8, 0, (o + 1) / 8, 1)
  }
  const armOptions = {
    width: 0.225,
    height: 0.675,
    depth: 0.225,
    faceUV: faceUVs,
  }
  const leftArm = Babylon.MeshBuilder.CreateBox('leftArm', armOptions, scene)
  leftArm.material = armMaterial
  const armRightLeg = Babylon.MeshBuilder.CreateBox('rightLeg', armOptions, scene)
  armRightLeg.material = armMaterial

  const legMaterial = new Babylon.StandardMaterial('leg', scene)
  texture = new Babylon.Texture(
    'assets/textures/steveleg.png',
    scene,
    true,
    false,
    Babylon.Texture.NEAREST_SAMPLINGMODE,
  )
  legMaterial.diffuseTexture = texture
  legMaterial.specularColor = new Babylon.Color3(0, 0, 0)
  faceUVs = new Array(6)
  for (let o = 0; o < 6; o++) {
    faceUVs[o] = new Babylon.Vector4(o / 8, 0, (o + 1) / 8, 1)
  }
  const legOptions = {
    width: 0.225,
    height: 0.675,
    depth: 0.225,
    faceUV: faceUVs,
  }
  const leftLeg = Babylon.MeshBuilder.CreateBox('leftLeg', legOptions, scene)
  leftLeg.material = legMaterial
  const rightLeg = Babylon.MeshBuilder.CreateBox('rightLeg', legOptions, scene)
  rightLeg.material = legMaterial

  leftArm.setPivotPoint(new Babylon.Vector3(0, 0.225, 0))
  armRightLeg.setPivotPoint(new Babylon.Vector3(0, 0.225, 0))
  leftLeg.setPivotPoint(new Babylon.Vector3(0, 0.3375, 0))
  rightLeg.setPivotPoint(new Babylon.Vector3(0, 0.3375, 0))

  head.parent = torso
  leftLeg.parent = torso
  rightLeg.parent = torso
  leftArm.parent = torso
  armRightLeg.parent = torso

  head.position = new Babylon.Vector3(0, 0.5625, 0)
  leftLeg.position = new Babylon.Vector3(0.1125, -0.3375, 0)
  rightLeg.position = new Babylon.Vector3(-0.1125, -0.3375, 0)
  leftArm.position = new Babylon.Vector3(0.3375, 0.225, 0)
  armRightLeg.position = new Babylon.Vector3(-0.3375, 0.225, 0)

  let g = 0
  let _ = 0
  let v = 0
  torso.walking = true
  torso.animate = function (this: SteveTorsoMesh, delta: number): void {
    const t = (g += delta) * 0.01
    const i = g * 0.0005
    const n = g * 0.00065
    let r = 1.2
    let o = 1
    if (!this.walking) {
      r = 0
      o = 0
    }
    _ += (r - _) / 4
    v += (o - v) / 4
    leftLeg.rotation.x = Math.sin(t) * _
    rightLeg.rotation.x = -Math.sin(t) * _
    leftArm.rotation.x = -Math.sin(t) * _
    armRightLeg.rotation.x = Math.sin(t) * _
    leftArm.rotation.z = Math.abs(Math.sin(i)) * v
    armRightLeg.rotation.z = -Math.abs(Math.sin(n)) * v
  }

  return torso
}
