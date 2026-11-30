import * as Babylon from 'babylonjs'

const PARTICLE_STRIDE = 9

export interface Particle {
  position: Babylon.Vector3
  velocity: Babylon.Vector3
  size: number
  age: number
  lifetime: number
}

export interface ParticleColor {
  r: number
  g: number
  b: number
  a?: number
}

export interface ParticleRange extends Array<number> {}

export interface ParticleParent {
  absolutePosition: Babylon.Vector3
  getAbsolutePosition(): Babylon.Vector3
}

export interface ParticleGame {
  world: {
    getBlockID(x: number, y: number, z: number): number
  }
}

function createParticle(): Particle {
  return {
    position: Babylon.Vector3.Zero(),
    velocity: Babylon.Vector3.Zero(),
    size: 1,
    age: 0,
    lifetime: 1,
  }
}

function initializeParticle(particle: Particle): void {
  particle.position.copyFromFloats(0, 0, 0)
  particle.velocity.x = (Math.random() - 0.5) * 5
  particle.velocity.y = Math.random() * 0.5 * 5 + 2
  particle.velocity.z = (Math.random() - 0.5) * 5
  particle.size = Math.random() * 1
  particle.age = 0
  particle.lifetime = 2
}

function nearlyEqual(first: number, second: number): boolean {
  return Math.abs(first - second) < 0.00001
}

function expandBounds(min: Babylon.Vector3, max: Babylon.Vector3, x: number, y: number, z: number): void {
  if (x < min.x) {
    min.x = x
  } else if (x > max.x) {
    max.x = x
  }
  if (y < min.y) {
    min.y = y
  } else if (y > max.y) {
    max.y = y
  }
  if (z < min.z) {
    min.z = z
  } else if (z > max.z) {
    max.z = z
  }
}

function isPassableBlock(blockId: number): boolean {
  return blockId != 0 && blockId != 7 && blockId != 17 && blockId != 40 && blockId != 41 && blockId != 5 && blockId != 6 && blockId != 8 && blockId != 15 && blockId != 16
}

function spawnParticle(system: ParticleSystem): void {
  const particle = system._dummyParticle
  system.initParticle(particle)
  const data = system._data
  const offset = system._alive * PARTICLE_STRIDE
  data[offset] = particle.position.x
  data[offset + 1] = particle.position.y
  data[offset + 2] = particle.position.z
  data[offset + 3] = particle.velocity.x
  data[offset + 4] = particle.velocity.y
  data[offset + 5] = particle.velocity.z
  data[offset + 6] = particle.size
  data[offset + 7] = particle.age
  data[offset + 8] = particle.lifetime
  system._alive += 1
}

function removeParticle(system: ParticleSystem, index: number): void {
  const data = system._data
  const last = (system._alive - 1) * PARTICLE_STRIDE
  const target = index * PARTICLE_STRIDE
  for (let component = 0; component < PARTICLE_STRIDE; ++component) {
    data[target + component] = data[last + component]
  }
  system._alive -= 1
}

function updateBoundingInfo(system: ParticleSystem): void {
  const particle = system._dummyParticle
  let maxSize = 0
  const min = new Babylon.Vector3(Infinity, Infinity, Infinity)
  const max = new Babylon.Vector3(-Infinity, -Infinity, -Infinity)
  const halfGravity = system.gravity / 2
  for (let sample = 0; sample < 30; ++sample) {
    system.initParticle(particle)
    expandBounds(min, max, particle.position.x, particle.position.y, particle.position.z)
    const lifetime = particle.lifetime
    const futureX = particle.position.x + lifetime * particle.velocity.x
    const futureY = particle.position.y + lifetime * particle.velocity.y + lifetime * lifetime * halfGravity
    const futureZ = particle.position.z + lifetime * particle.velocity.z
    expandBounds(min, max, futureX, futureY, futureZ)
    maxSize = Math.max(maxSize, particle.size)
  }
  min.subtractFromFloatsToRef(maxSize, maxSize, maxSize, min)
  max.subtractFromFloatsToRef(-maxSize, -maxSize, -maxSize, max)
  system.mesh._boundingInfo = new Babylon.BoundingInfo(min, max)
}

function applyParentOffset(system: ParticleSystem): void {
  if (system.parent) {
    let absolutePosition = system.parent.absolutePosition
    if (system._startingThisFrame) {
      absolutePosition = system.parent.getAbsolutePosition()
      system._startingThisFrame = false
    }
    system.mesh.position.copyFrom(absolutePosition)
  }
  const dx = system.mesh.position.x - system._lastPos.x
  const dy = system.mesh.position.y - system._lastPos.y
  const dz = system.mesh.position.z - system._lastPos.z
  system._lastPos.copyFrom(system.mesh.position)
  if (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) < 0.001) {
    return
  }
  const data = system._data
  for (let particleIndex = 0; particleIndex < system._alive; particleIndex++) {
    const offset = particleIndex * PARTICLE_STRIDE
    data[offset] -= dx
    data[offset + 1] -= dy
    data[offset + 2] -= dz
  }
}

function emitFromDelta(system: ParticleSystem, count: number): void {
  system._toEmit += count
  const toEmit = Math.floor(system._toEmit)
  system._toEmit -= toEmit
  let target = system._alive + toEmit
  if (target > system.capacity) {
    target = system.capacity
  }
  while (system._alive < target) {
    spawnParticle(system)
  }
}

function integrateParticles(system: ParticleSystem, delta: number): void {
  const gravity = system.gravity * delta
  const data = system._data
  const friction = system.friction
  let offset = 0
  const position = system.mesh.position
  for (let particleIndex = 0; particleIndex < system._alive; ++particleIndex) {
    data[offset + 4] += gravity
    data[offset] += data[offset + 3] * delta
    data[offset + 1] += data[offset + 4] * delta
    data[offset + 2] += data[offset + 5] * delta
    const x = position.x + data[offset]
    const y = position.y + data[offset + 1]
    const z = position.z + data[offset + 2]
    const halfSize = data[offset + 6] * 0.5
    if (data[offset + 4] > 0) {
      const blockId = system.game.world.getBlockID(Math.floor(x), Math.floor(y + halfSize), Math.floor(z))
      if (isPassableBlock(blockId)) {
        data[offset + 1] -= data[offset + 4] * delta
        data[offset + 4] = 0
      }
    }
    if (data[offset + 4] < 0) {
      const blockId = system.game.world.getBlockID(Math.floor(x), Math.floor(y - halfSize), Math.floor(z))
      if (isPassableBlock(blockId)) {
        data[offset + 1] -= data[offset + 4] * delta
        data[offset + 4] = 0
      }
    }
    if (data[offset + 3] > 0) {
      const blockId = system.game.world.getBlockID(Math.floor(x + halfSize), Math.floor(y), Math.floor(z))
      if (isPassableBlock(blockId)) {
        data[offset] -= data[offset + 3] * delta
        data[offset + 3] = 0
      }
    }
    if (data[offset + 3] < 0) {
      const blockId = system.game.world.getBlockID(Math.floor(x - halfSize), Math.floor(y), Math.floor(z))
      if (isPassableBlock(blockId)) {
        data[offset] -= data[offset + 3] * delta
        data[offset + 3] = 0
      }
    }
    if (data[offset + 5] > 0) {
      const blockId = system.game.world.getBlockID(Math.floor(x), Math.floor(y), Math.floor(z + halfSize))
      if (isPassableBlock(blockId)) {
        data[offset + 2] -= data[offset + 5] * delta
        data[offset + 5] = 0
      }
    }
    if (data[offset + 5] < 0) {
      const blockId = system.game.world.getBlockID(Math.floor(x), Math.floor(y), Math.floor(z - halfSize))
      if (isPassableBlock(blockId)) {
        data[offset + 2] -= data[offset + 5] * delta
        data[offset + 5] = 0
      }
    }
    if (data[offset + 4] == 0) {
      data[offset + 3] *= friction
      data[offset + 4] *= friction
      data[offset + 5] *= friction
    }
    const age = data[offset + 7] + delta
    if (age > data[offset + 8]) {
      removeParticle(system, particleIndex)
      particleIndex--
    } else {
      data[offset + 7] = age
      offset += PARTICLE_STRIDE
    }
  }
}

function updateColorState(system: ParticleSystem): void {
  system._needsColorUpdate = false
  const color0 = system._color0
  const color1 = system._color1
  const alphaChanged = !nearlyEqual(color0.a, 1) || !nearlyEqual(color0.a, color1.a)
  const rgbChanged = !nearlyEqual(color0.r, color1.r) || !nearlyEqual(color0.g, color1.g) || !nearlyEqual(color0.b, color1.b)
  system._updateColors = alphaChanged || rgbChanged
  system.mesh.hasVertexAlpha = alphaChanged
  if (system.material) {
    if (rgbChanged || alphaChanged) {
      system.material.diffuseTexture = null
      system.material.ambientTexture = system.texture
      system.material.opacityTexture = system.texture
      system.material.diffuseColor = Babylon.Color3.White()
      system.material.useAlphaFromDiffuseTexture = true
      if (system.texture) {
        system.texture.hasAlpha = false
      }
    } else {
      system.material.diffuseTexture = system.texture
      system.material.ambientTexture = null
      system.material.opacityTexture = null
      system.material.diffuseColor = new Babylon.Color3(color0.r, color0.g, color0.b)
      system.material.useAlphaFromDiffuseTexture = false
      if (system.texture) {
        system.texture.hasAlpha = true
      }
    }
  }
}

function updateParticlePositions(system: ParticleSystem): void {
  const positions = system._positions
  const data = system._data
  const camera = system._scene.activeCamera
  const matrix = Babylon.Matrix.Identity()
  Babylon.Matrix.LookAtLHToRef(camera!.globalPosition, system.mesh.position, Babylon.Vector3.Up(), matrix)
  const identityValues = matrix.m as unknown as Float32Array
  identityValues[12] = identityValues[13] = identityValues[14] = 0
  matrix.invert()
  const view = matrix.m as unknown as Float32Array
  for (let particleIndex = 0, size0 = system._size0, sizeDelta = system._size1 - size0; particleIndex < system._alive; particleIndex++) {
    const dataOffset = particleIndex * PARTICLE_STRIDE
    const lifetimeRatio = data[dataOffset + 7] / data[dataOffset + 8]
    const halfSize = data[dataOffset + 6] * (size0 + sizeDelta * lifetimeRatio) / 2
    let positionOffset = particleIndex * 12
    for (let corner = 0; corner < 4; corner++) {
      const localX = corner === 1 || corner === 2 ? halfSize : -halfSize
      const localY = corner > 1 ? halfSize : -halfSize
      const divisor = localX * view[3] + localY * view[7] + view[15]
      positions[positionOffset] = data[dataOffset] + (localX * view[0] + localY * view[4]) / divisor
      positions[positionOffset + 1] = data[dataOffset + 1] + (localX * view[1] + localY * view[5]) / divisor
      positions[positionOffset + 2] = data[dataOffset + 2] + (localX * view[2] + localY * view[6]) / divisor
      positionOffset += 3
    }
  }
  system.mesh.updateVerticesData(Babylon.VertexBuffer.PositionKind, positions, false, false)
}

function updateParticleColors(system: ParticleSystem): void {
  const data = system._data
  const colors = system._colors
  const color0 = system._color0
  const color1 = system._color1
  const red0 = color0.r
  const green0 = color0.g
  const blue0 = color0.b
  const alpha0 = color0.a
  const redDelta = color1.r - red0
  const greenDelta = color1.g - green0
  const blueDelta = color1.b - blue0
  const alphaDelta = color1.a - alpha0
  for (let particleIndex = 0; particleIndex < system._alive; particleIndex++) {
    const dataOffset = particleIndex * PARTICLE_STRIDE
    const lifetimeRatio = data[dataOffset + 7] / data[dataOffset + 8]
    const red = red0 + redDelta * lifetimeRatio
    const green = green0 + greenDelta * lifetimeRatio
    const blue = blue0 + blueDelta * lifetimeRatio
    const alpha = alpha0 + alphaDelta * lifetimeRatio
    let colorOffset = particleIndex * 16
    for (let vertex = 0; vertex < 4; vertex++) {
      colors[colorOffset] = red
      colors[colorOffset + 1] = green
      colors[colorOffset + 2] = blue
      colors[colorOffset + 3] = alpha
      colorOffset += 4
    }
  }
  system.mesh.updateVerticesData(Babylon.VertexBuffer.ColorKind, colors, false, false)
}

function disposeSystem(system: ParticleSystem): void {
  system.stop()
  if (system._createdOwnMaterial) {
    system.material.ambientTexture = null
    system.material.opacityTexture = null
    system.material.diffuseTexture = null
    system.material.dispose(false, false)
  }
  system.material = null as unknown as Babylon.StandardMaterial
  system.mesh.geometry!.dispose()
  system.mesh.dispose()
  system.mesh = null as unknown as Babylon.Mesh
  system.texture = null as unknown as Babylon.Texture
  system.curriedAnimate = null as unknown as () => void
  system.initParticle = null as unknown as (particle: Particle) => void
  system._scene = null as unknown as Babylon.Scene
  system._dummyParticle = null as unknown as Particle
  system._color0 = null as unknown as Babylon.Color4
  system._color1 = null as unknown as Babylon.Color4
  system._data = null as unknown as Float32Array
  system._positions.length = 0
  system._colors.length = 0
  system._positions = null as unknown as number[]
  system._colors = null as unknown as number[]
  system.parent = null as unknown as ParticleParent
  system._disposed = true
}

export class ParticleSystem {
  declare capacity: number
  declare rate: number
  declare mesh: Babylon.Mesh
  declare material: Babylon.StandardMaterial
  declare texture: Babylon.Texture
  declare gravity: number
  declare friction: number
  declare fps: number
  declare disposeOnEmpty: boolean
  declare stopOnEmpty: boolean
  declare parent: ParticleParent
  declare onDispose: () => void
  declare game: ParticleGame
  declare _scene: Babylon.Scene
  declare _alive: number
  declare _data: Float32Array
  declare _dummyParticle: Particle
  declare _color0: Babylon.Color4
  declare _color1: Babylon.Color4
  declare _updateColors: boolean
  declare _size0: number
  declare _size1: number
  declare _positions: number[]
  declare _colors: number[]
  declare _playing: boolean
  declare _disposed: boolean
  declare _lastPos: Babylon.Vector3
  declare _startingThisFrame: boolean
  declare _toEmit: number
  declare _createdOwnMaterial: boolean
  declare _needsColorUpdate: boolean
  declare initParticle: (particle: Particle) => void
  declare curriedAnimate: () => void

  constructor(
    capacity?: number,
    rate?: number,
    scene?: Babylon.Scene | null,
    color?: ParticleColor | null,
    range0?: ParticleRange | null,
    range1?: ParticleRange | null,
    game?: ParticleGame | null,
  ) {
    capacity ||= 100
    if (isNaN(rate as number)) {
      rate = 0
    }
    if (!scene) {
      throw "Invalid scene passed to mesh-particle-system"
    }
    color = color || { r: 1, g: 1, b: 1, a: 1 }
    range0 = range0 || [0, 1]
    range1 = range1 || [0, 1]

    this.capacity = capacity
    this.rate = rate as number
    this.mesh = new Babylon.Mesh("MPS-mesh", scene)
    this.material = null as unknown as Babylon.StandardMaterial
    this.texture = null as unknown as Babylon.Texture
    this.gravity = -1
    this.friction = 0.85
    this.fps = 60
    this.disposeOnEmpty = false
    this.stopOnEmpty = false
    this.parent = null as unknown as ParticleParent
    this.onDispose = null as unknown as () => void
    this.game = game as ParticleGame
    this._scene = scene
    this._alive = 0
    this._data = new Float32Array(capacity * PARTICLE_STRIDE)
    this._dummyParticle = createParticle()
    this._color0 = new Babylon.Color4(color.r, color.g, color.b, color.a as number)
    this._color1 = new Babylon.Color4(color.r, color.g, color.b, color.a as number)
    this._updateColors = false
    this._size0 = 1
    this._size1 = 1
    this._positions = []
    this._colors = []
    this._playing = false
    this._disposed = false
    this._lastPos = Babylon.Vector3.Zero()
    this._startingThisFrame = false
    this._toEmit = 0
    this._createdOwnMaterial = false
    this._needsColorUpdate = true

    const positions = this._positions
    const colors = this._colors
    const indices: number[] = []
    const uvs: number[] = []
    range0[0]
    range1[1]
    range0[1]
    range1[1]
    range0[1]
    range1[0]
    range0[0]
    range1[0]
    for (let particleIndex = 0; particleIndex < capacity; particleIndex++) {
      positions.push(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)
      indices.push(particleIndex * 4, particleIndex * 4 + 1, particleIndex * 4 + 2)
      indices.push(particleIndex * 4, particleIndex * 4 + 2, particleIndex * 4 + 3)
      const tile = 1 / 16 * Math.floor(Math.random() * 12)
      const offset = tile + 0.25
      uvs.push(offset, tile, tile, tile, tile, offset, offset, offset)
      for (let vertex = 0; vertex < 4; vertex++) {
        colors.push(color.r, color.g, color.b, color.a as number)
      }
    }
    const vertexData = new Babylon.VertexData()
    vertexData.positions = positions
    vertexData.indices = indices
    vertexData.uvs = uvs
    vertexData.colors = colors
    vertexData.applyToMesh(this.mesh, true)
    this.initParticle = initializeParticle
    const self = this
    this.curriedAnimate = function () {
      self.animate(self._scene.getEngine().getDeltaTime() * 0.001)
    }
  }

  start(): void {
    if (!this._playing) {
      if (this._disposed) {
        throw new Error("Already disposed")
      }
      this._scene.registerBeforeRender(this.curriedAnimate)
      updateBoundingInfo(this)
      this._playing = true
      this._startingThisFrame = true
    }
  }

  stop(): void {
    if (this._playing) {
      this._scene.unregisterBeforeRender(this.curriedAnimate)
      this._playing = false
    }
  }

  setTexture(texture?: Babylon.Texture | null, material?: Babylon.StandardMaterial | null): void {
    if (material) {
      if (this.material && this._createdOwnMaterial) {
        this.material.dispose(false, false)
      }
      this.material = material as Babylon.StandardMaterial
      this._createdOwnMaterial = false
    } else if (!this.material) {
      this.material = new Babylon.StandardMaterial("MPS-mat", this._scene)
      this.material.specularColor = Babylon.Color3.Black()
      this.material.emissiveColor = Babylon.Color3.White()
      this.material.checkReadyOnlyOnce = true
      this._createdOwnMaterial = true
    }
    this.mesh.material = this.material
    this.texture = texture as Babylon.Texture
    this._needsColorUpdate = true
  }

  setAlphaRange(alpha0: number, alpha1: number): void {
    this._color0.a = alpha0
    this._color1.a = alpha1
    this._needsColorUpdate = true
  }

  setColorRange(color0: ParticleColor, color1: ParticleColor): void {
    this._color0.r = color0.r
    this._color0.g = color0.g
    this._color0.b = color0.b
    this._color1.r = color1.r
    this._color1.g = color1.g
    this._color1.b = color1.b
    this._needsColorUpdate = true
  }

  setSizeRange(size0: number, size1: number): void {
    this._size0 = size0
    this._size1 = size1
  }

  emit(count: number): void {
    this.start()
    this._toEmit += count
  }

  dispose(): void {
    if (this.onDispose) {
      this.onDispose()
    }
    disposeSystem(this)
  }

  animate(delta: number): void {
    if (this && this._needsColorUpdate) {
      updateColorState(this)
    }
    if (delta > 0.1) {
      delta = 0.1
    }
    applyParentOffset(this)
    emitFromDelta(this, this.rate * delta)
    integrateParticles(this, delta)
    updateParticlePositions(this)
    if (this._updateColors) {
      updateParticleColors(this)
    }
    this.mesh.subMeshes[0].indexCount = this._alive * 6
    if (this._alive === 0 && this.rate === 0) {
      if (this.disposeOnEmpty) {
        this.dispose()
      } else if (this.stopOnEmpty) {
        this.stop()
      }
    }
  }
}

export default ParticleSystem
