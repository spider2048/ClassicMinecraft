import * as Babylon from 'babylonjs'
import type { Noa } from 'noa-engine'
import ParticleSystem, { type Particle } from './particle-system.ts'

interface ParticleRendering {
  getScene(): Babylon.Scene
  addDynamicMesh(mesh: Babylon.Mesh): void
}

interface ParticleConfig {
  cap: number
  g: number
  emit: number
  rate: number
  tex: Babylon.Texture
  alphas: number[]
  colors: Babylon.Color3[]
  sizes: number[]
  init(particle: Particle): void
}

interface ParticleDispatcher {
  (type: string, texture: unknown, size: number): ParticleSystem
}

export default function createParticlesModule(engine: Noa): ParticleDispatcher {
  const rendering = engine.rendering as unknown as ParticleRendering
  const scene = rendering.getScene()
  const grassDirtTexture = new Babylon.Texture(
    'assets/textures/grass_dirt.png',
    scene,
    true,
    false,
    Babylon.Constants.TEXTURE_NEAREST_NEAREST_MIPNEAREST,
  )
  new Babylon.Texture('assets/textures/grass.png', scene, true, false)

  const configs: { debris: ParticleConfig } = {} as { debris: ParticleConfig }
  configs.debris = {
    cap: 64,
    g: -10,
    emit: 32,
    rate: 0,
    tex: grassDirtTexture,
    alphas: [1, 1],
    colors: [Babylon.Color3.White(), Babylon.Color3.White()],
    sizes: [1, 1],
    init(particle: Particle): void {
      particle.position.x = Math.random() * 0.8 - 0.4
      particle.position.y = Math.random() * 0.8 - 0.4
      particle.position.z = Math.random() * 0.8 - 0.4
      particle.velocity.x = Math.random() * 4 - 2
      particle.velocity.y = Math.random() * 4
      particle.velocity.z = Math.random() * 4 - 2
      particle.size = 0.05 + Math.random() * 0.15
      particle.age = Math.random() * 1.5
      particle.lifetime = 2
    },
  }

  return function (type: string, texture: unknown, size: number): ParticleSystem {
    const config = configs[type as keyof typeof configs]
    if (config) {
      Math.random()
      Math.random()
      const color = new Babylon.Color3(size, size, size)
      const system = new ParticleSystem(config.cap, config.rate, scene, color, [0, 1], [0, 1], engine)
      system.gravity = config.g
      system.setAlphaRange(config.alphas[0], config.alphas[1])
      system.setColorRange(config.colors[0], config.colors[1])
      system.setSizeRange(config.sizes[0], config.sizes[1])
      system.initParticle = config.init
      system.stopOnEmpty = true
      system.setTexture(texture as Babylon.Texture)
      if (config.emit) {
        system.emit(config.emit)
        system.disposeOnEmpty = true
      }
      rendering.addDynamicMesh(system.mesh)
      return system
    }
    return undefined as unknown as ParticleSystem
  }
}
