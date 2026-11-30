declare module 'noa-engine' {
  export interface Vec3Like {
    x: number
    y: number
    z: number
  }

  export interface NoaSettings {
    music: boolean
    sound: boolean
    invert: boolean
    fps: boolean
    drawDistance: number
    forward: string
    left: string
    backward: string
    right: string
    jump: string
    build: string
    chat: string
    fog: string
    saveLoc: string
    loadLoc: string
    username: string
    [key: string]: unknown
  }

  export interface NoaOptions {
    chunkSize?: number
    chunkAddDistance?: number
    chunkRemoveDistance?: number
    blockTestDistance?: number
    playerStart?: number[]
    playerHeight?: number
    texturePath?: string
    useAO?: boolean
    stickyPointerLock?: boolean
    bindings?: Record<string, string>
    settings?: NoaSettings
    [key: string]: unknown
  }

  export interface Chunk {
    shape: number[]
    set(x: number, y: number, z: number, id: number): void
  }

  export interface TargetedBlock {
    blockID: number
    position: number[]
    adjacent: number[]
  }

  export interface PositionData {
    position: number[]
  }

  export interface HostInfo {
    maxPlayers?: number
    spawnPoint?: Vec3Like | null
    gameFull?: boolean
    noSuchGame?: boolean
    numberOfChangedBlocks?: number
    [key: string]: unknown
  }

  export interface VersionOverlayLike {
    showFps: boolean
    lastRedraw: number
    redraw(): void
    resize(): void
  }

  export interface Noa {
    settings: NoaSettings
    addMode: boolean
    worldSize: number
    worldHeight: number
    waterLevel: number
    waterTexture: import('babylonjs').Texture | null
    time: number
    hostInfo: HostInfo
    targetedBlock: TargetedBlock | null
    playerEntity: number
    version?: VersionOverlayLike
    setName?: (name: string) => void
    inputs: {
      state: {
        active: boolean
        forward: boolean
        backward: boolean
        left: boolean
        right: boolean
        [key: string]: unknown
      }
      down: {
        on(event: string, listener: (...args: any[]) => void): void
      }
    }
    registry: {
      _textures: unknown[]
      registerMaterial(
        name: string,
        color: number[] | null,
        texture: string | null,
        transparent?: boolean,
      ): number
      registerBlock(id: number, options: Record<string, unknown>): number
      getBlockFaceMaterialAccessor(): (blockId: number, face: number) => number
    }
    world: {
      on(event: 'worldDataNeeded', listener: (chunkKey: string, chunk: Chunk, ...args: any[]) => void): void
      getBlockID(x: number, y: number, z: number): number
      setBlockID(id: number, x: number, y: number, z: number): void
      setChunkData(chunkKey: string, chunk: Chunk): void
    }
    rendering: {
      _camera: {
        minZ: number
        fov: number
        maxZ: number
      }
      _cameraHolder: {
        position: import('babylonjs').Vector3
      }
      _rotationHolder: {
        rotation: Vec3Like
      }
      _scene: import('babylonjs').Scene
      fogWorld: number
      fogWater: number
      fogLava: number
      _camLocBlock: number
      makeStandardMaterial(name: string): import('babylonjs').StandardMaterial
      resize(): void
    }
    entities: {
      getPosition(entity: number): number[]
      getPositionData(entity: number): PositionData
      setPosition(entity: number, x: number, y: number, z: number): void
      setPhysicsInterpolation(entity: number, enabled: boolean): void
    }
    cameraControls: {
      inverseY: boolean
    }
    on(event: 'tick', listener: (delta: number) => void): void
    on(event: 'setPreviewBlock', listener: (blockId: number) => void): void
    on(
      event: 'cycleDrawDistance' | 'toggleMusic' | 'toggleSound' | 'toggleInvertMouse' | 'toggleFps' | 'saveSettings',
      listener: () => void,
    ): void
    on(event: string, listener: (...args: any[]) => void): void
    emit(event: 'saveSettings'): void
    emit(event: 'targetBlockChanged', block: TargetedBlock | null): void
    emit(event: string, ...args: any[]): void
    setPaused(paused: boolean): void
    pick(
      origin: number[],
      direction: number[],
      distance: number,
      includeFluids: boolean,
    ): { position: number[] } | null
    setBlock(id: number, position: number[]): void
    addBlock(id: number, position: number[], localPlayer: boolean): unknown
    resetTargetBlock(): void
    [key: string]: unknown
  }

  export default function createNoa(options: NoaOptions): Noa
}

declare const noa: import('noa-engine').Noa
declare const scene: import('babylonjs').Scene

declare module 'aabb-3d' {
  interface AabbInstance {
    base: number[]
    max: number[]
    vec: number[]
    mag: number
    setPosition?: (position: number[]) => AabbInstance
    [key: string]: unknown
  }

  const AABB: {
    new (position: number[], vec: number[]): AabbInstance
    (position: number[], vec: number[]): AabbInstance
    prototype: AabbInstance
  }

  export default AABB
}

declare module 'process/browser' {
  const process: {
    env: Record<string, string | undefined>
    browser: boolean
    nextTick(callback: (...args: unknown[]) => void, ...args: unknown[]): void
    [key: string]: unknown
  }
  export default process
}
