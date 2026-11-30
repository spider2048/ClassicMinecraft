import SaveGame from './save-game.ts'
import * as BabylonLib from 'babylonjs'
import createNoa, {
  type Chunk,
  type HostInfo,
  type Noa,
  type NoaOptions,
  type NoaSettings,
  type Vec3Like,
} from 'noa-engine'
import createConnectionOverlayModule from './connection-overlay.ts'
import createParticlesModule from './debris-particles.ts'
import createSoundPlayerModule from './sound-player.ts'
import createLoadingScreenModule from './loading-screen.ts'
import createInventoryModule from './hotbar-inventory.ts'
import createBuildMenuModule from './block-picker.ts'
import createPauseMenuModule from './pause-menu.ts'
import createVersionOverlayModule from './version-overlay.ts'
import createSkyMeshModule from './cloud-mesh.ts'
import registerDayNightModule from './crosshair.ts'
import registerSoundsModule from './world-surfaces.ts'
import createFoliageMeshModule from './selection-mesh.ts'
import createWaterMeshModule from './water-mesh.ts'
import createHotbarModule from './preview-block.ts'
import createSteveModule from './steve.ts'
import createRemotePlayerModule from './remote-player.ts'

interface PositionLike {
  x: number
  y: number
  z: number
}

interface FireEvent {
  targetedBlockBlockID: number
  targetedBlockPosition: number[]
  targetedBlockAdjacentPosition: number[]
  chosenBlock: number
  addMode: boolean
  localPlayer?: boolean
}

interface ChatPlayer {
  state: { name: string }
  network?: { maxPlayers: number } | null
  sendMessage(message: string): void
  emitFireEvent(event: FireEvent): void
  setPosition(position: PositionLike, rotation: Vec3Like, spawned: boolean): void
}

interface NetworkLike {
  state: {
    players: Record<string, { state: { name: string; position: PositionLike } }>
  }
  getSpawnedPlayerNames(): string[]
  kickPlayer(name: string): string
  setSpawnToCurrentPosition(): string
  getPositionFor(name: string): PositionLike | null
}

interface GameClient {
  broadcast(message: unknown): void
  state: { changedBlocks: unknown[] }
}

interface GameOptions {
  network: NetworkLike
  player?: ChatPlayer | null
  seed: number
  singlePlayer?: boolean
}

interface SoundSpec {
  id: string
  volume: number
  pitch: number
}

interface SoundPlayer {
  musicOn: boolean
  soundOn: boolean
  setMusicVolume(volume: number): void
  play(id: string, volume: number, pitch: number): void
}

interface ChangedBlock {
  p: number[]
  add: boolean
  bt: number
}

interface ChangedBlockHandler {
  setBlock(position: number[], blockId: number): void
  addBlock(position: number[], blockId: number): boolean
}

interface ChatLine {
  type: string
  message: string
  from: string
  timestamp: number
  isOld?: boolean
}

interface Chat {
  player: ChatPlayer | null
  isOpen: boolean
  open(): void
  close(): void
  sendMessage(message: string): void
  keydown(event: KeyboardEvent): void
  keypress(event: KeyboardEvent): void
  update(lines: ChatLine[]): void
  tick(): void
  redraw(): void
  resize(): void
}

interface LoadingScreen {
  task: string
  percent: number
  show(): void
  hide(): void
  tick(): void
  resize(): void
}

interface Inventory {
  currentId: number
  pick(blockId: number): void
  setIndex(index: number): void
  resize(): void
}

interface BuildMenu {
  isOpen: boolean
  open(): void
  close(): void
  resize(): void
}

interface PauseMenu {
  isOpen: boolean
  open(force?: boolean): void
  close(force?: boolean): void
  resize(): void
}

interface ConnectionOverlay {
  isOpen: boolean
  tick(): void
  show(reason: number): void
  resize(): void
}

interface VersionOverlay {
  showFps: boolean
  lastRedraw: number
  redraw(): void
  resize(): void
}

interface Hotbar {
  setBlock(blockId: number): void
}

interface SkyMesh {
  material: { diffuseTexture: { uOffset: number } }
}

interface FoliageMesh {
  material: unknown
}

interface WaterMesh {
  material: unknown
}

interface RemotePlayer {
  remove(): void
  setPosition(x: number, y: number, z: number): void
  setRotation(x: number, y: number, z: number): void
  walking: boolean
}

interface Steve {
  state: { shouldRemove: boolean }
  tick(delta: number): void
  remove(): void
}

interface Particles {
  (kind: string, texture: unknown, brightness: number): {
    mesh: { position: { copyFromFloats(x: number, y: number, z: number): void } }
  }
}

interface WorkerData {
  string: string
  percent: number
  tiles: number[] | null
}

interface ScheduledTask {
  func: (...args: any[]) => void
  args: any[]
}

interface MouseWheelLikeEvent extends Event {
  ctrlKey?: boolean
}

interface StoredSettings extends NoaSettings {
  back?: unknown
}

const createConnectionOverlay: (engine: Noa | Record<string, never>) => ConnectionOverlay =
  createConnectionOverlayModule
const createParticles: (engine: Noa) => Particles = createParticlesModule
const createSoundPlayer: () => SoundPlayer = createSoundPlayerModule
const createLoadingScreen: () => LoadingScreen = createLoadingScreenModule
const createInventory: (engine: Noa) => Inventory = createInventoryModule
const createBuildMenu: (inventory: Inventory) => BuildMenu = createBuildMenuModule
const createPauseMenu: (engine: Noa, singlePlayer?: boolean) => PauseMenu = createPauseMenuModule
const createVersionOverlay: () => VersionOverlay = createVersionOverlayModule
const createSkyMesh: (engine: Noa) => SkyMesh = createSkyMeshModule
const registerDayNight: (engine: Noa) => void = registerDayNightModule
const registerSounds: (engine: Noa, chunkSize: number) => void = registerSoundsModule
const createFoliageMesh: (engine: Noa) => FoliageMesh = createFoliageMeshModule
const createWaterMesh: (engine: Noa) => WaterMesh = createWaterMeshModule
const createHotbar: (engine: Noa, blocks: number[]) => Hotbar = createHotbarModule
const createSteve: (engine: Noa, x: number, y: number, z: number) => Steve = createSteveModule
const createRemotePlayer: (
  engine: Noa,
  x: number,
  y: number,
  z: number,
  name: string,
  id: number,
) => RemotePlayer = createRemotePlayerModule

function createChat(engine: Noa): Chat {
  let scale = 2
  let height = 256
  let maxLines = 10
  const canvas = document.createElement('canvas')
  canvas.width = window.innerWidth - 16
  canvas.height = height * scale
  const context = canvas.getContext('2d') as CanvasRenderingContext2D
  context.imageSmoothingEnabled = false
  const container = document.getElementById('chat') as HTMLElement
  container.appendChild(canvas)
  container.style.width = canvas.width + 'px'
  container.style.height = height * scale + 'px'
  let input = ''
  let openedAt = 0
  let lines: ChatLine[] = []
  let lastTick = 0

  const chat: Chat = {
    player: null,
    isOpen: false,
    open: function (): void {
      maxLines = 20
      openedAt = performance.now()
      chat.isOpen = true
      height = 512
      chat.resize()
      document.addEventListener('keypress', chat.keypress, false)
      document.addEventListener('keydown', chat.keydown, false)
      document.exitPointerLock()
      engine.inputs.state.active = false
    },
    close: function (): void {
      document.removeEventListener('keypress', chat.keypress)
      document.removeEventListener('keydown', chat.keydown)
      const noaContainer = document.getElementById('noa-container')
      setTimeout(function () {
        if (noaContainer != null) {
          noaContainer.requestPointerLock()
        }
      }, 200)
      maxLines = 10
      chat.isOpen = false
      height = 256
      chat.resize()
      engine.inputs.state.active = true
    },
    sendMessage: function (messageText: string): void {
      if (messageText.indexOf('/') === 0) {
        let message = 'Unknown command. Type "/help" for help.'
        if (messageText.indexOf('/ban') === 0) {
          message = 'Command disabled.'
        }
        if (messageText.indexOf('/banip') === 0) {
          message = 'Command disabled.'
        }
        if (messageText.indexOf('/say') === 0) {
          message = 'Command disabled.'
        }
        if (messageText.indexOf('/deop') === 0) {
          message = 'Command disabled.'
        }
        if (messageText.indexOf('/kick') === 0) {
          const name = messageText.substr(messageText.indexOf('kick') + 5).trim()
          message = Game.getInstance().kickPlayer(name)
        }
        if (messageText.indexOf('/op') === 0) {
          message = 'Command disabled.'
        }
        if (messageText.indexOf('/tp') === 0) {
          const name = messageText.substr(messageText.indexOf('tp') + 3).trim()
          message = Game.getInstance().teleportToPlayer(name)
        }
        if (messageText.indexOf('/unban') === 0) {
          message = 'Command disabled.'
        }
        if (messageText.indexOf('/setspawn') === 0) {
          message = Game.getInstance().setSpawn()
        }
        if (messageText.indexOf('/solid') === 0) {
          message = 'Command disabled.'
        }
        if (messageText.indexOf('/list') === 0) {
          message = JSON.stringify(Game.getInstance().getPlayerNames()).slice(1, -1)
        }
        if (messageText.indexOf('/help') === 0) {
          message = 'Available Commands: /list /kick /tp /setspawn /help'
        }
        lines.push({
          type: 'local',
          message: message,
          from: '',
          timestamp: new Date().getTime(),
        })
        if (lines.length > 20) {
          lines.shift()
        }
        return
      }
      if (chat.player != null) {
        chat.player.sendMessage(messageText)
      }
    },
    keydown: function (event: KeyboardEvent): void {
      if (event.shiftKey && event.keyCode === 55) {
        event.preventDefault()
        chat.keypress(event)
      }
      if (event.keyCode === 13) {
        const trimmed = input.trim()
        if (trimmed.length > 0) {
          chat.sendMessage(trimmed)
        }
        input = ''
        chat.redraw()
        return
      }
      if (event.keyCode === 8 && input.length > 0) {
        input = input.substring(0, input.length - 1)
      }
      chat.redraw()
    },
    keypress: function (event: KeyboardEvent): void {
      if (!(performance.now() < openedAt + 100)) {
        const key = event.key
        let nameLength = 10
        if (chat.player != null) {
          nameLength = chat.player.state.name.length
        }
        const allowed =
          "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ,.:-_'*!\\\"#%/()=+?[]{}<>@|$;"
        if (allowed.indexOf(key) >= 0 && input.length < 64 - (nameLength + 2)) {
          input += key
        }
        chat.redraw()
      }
    },
    update: function (entries: ChatLine[]): void {
      lines = (function (all: ChatLine[]): ChatLine[] {
        const unique = all.concat()
        for (let i = 0; i < unique.length; ++i) {
          for (let n = i + 1; n < unique.length; ++n) {
            if (JSON.stringify(unique[i]) === JSON.stringify(unique[n])) {
              unique.splice(n--, 1)
            }
          }
        }
        return unique
      })(lines.concat(entries))
      while (lines.length > 20) {
        lines.shift()
      }
      chat.redraw()
    },
    tick: function (): void {
      const now = new Date().getTime()
      if (!(now < lastTick + 1000)) {
        let changed = false
        for (let i = 0; i < lines.length; i++) {
          if (lines[i].timestamp + 10000 < now) {
            lines[i].isOld = true
            changed = true
          }
        }
        if (changed) {
          chat.redraw()
        }
        lastTick = now
      }
    },
    redraw: function (): void {
      context.clearRect(0, 0, canvas.width, height * scale)
      context.font = scale * 14 + 'px Minecraft, sans-serif'
      context.textBaseline = 'alphabetic'
      context.textAlign = 'left'
      let left = scale * 4
      const shadow = scale * 2
      if (chat.isOpen) {
        context.fillStyle = 'rgba(0,0,0,0.6)'
        context.fillRect(0, height * scale - scale * 25, canvas.width, height * scale)
        const inputY = height * scale - scale * 7
        context.fillStyle = 'rgb(63,63,63)'
        context.fillText('> ' + input, left + shadow, inputY + shadow)
        context.fillStyle = 'rgb(255,255,255)'
        context.fillText('> ' + input, left, inputY)
      }
      left = 0
      let lineNumber = 1
      for (let index = lines.length - 1; index >= 0; index--) {
        if (!lines[index].isOld || chat.isOpen) {
          if (lineNumber > maxLines) {
            break
          }
          let text = ''
          let color = 'rgb(255,255,255)'
          switch (lines[index].type) {
            case 'message':
              text = lines[index].from + ': ' + lines[index].message
              break
            case 'left':
              text = lines[index].from + ' left the game'
              color = 'rgb(255,255,64)'
              break
            case 'joined':
              text = lines[index].from + ' joined the game'
              color = 'rgb(255,255,64)'
              break
            case 'local':
              text = lines[index].message
              color = 'rgb(255,255,64)'
              break
          }
          const y = height * scale - scale * 25 - lineNumber++ * 15 * scale
          context.fillStyle = 'rgb(63,63,63)'
          context.fillText(text, left + shadow, y + shadow)
          context.fillStyle = color
          context.fillText(text, left, y)
        }
      }
    },
    resize: function (): void {
      scale = 2
      if (window.innerHeight < 600) {
        scale = 1
      }
      canvas.width = window.innerWidth - 16
      canvas.height = height * scale
      container.style.width = canvas.width + 'px'
      container.style.height = height * scale + 'px'
      context.imageSmoothingEnabled = false
      chat.redraw()
    },
  }
  chat.resize()
  return chat
}

(window as unknown as { BABYLON: typeof BabylonLib }).BABYLON = BabylonLib

class Game {
  declare static instance: Game | undefined

  declare playerSpawned: boolean
  declare worldGenerated: boolean
  declare worldInitialized: boolean
  declare client: GameClient | null
  declare network: NetworkLike
  declare soundPlayer: SoundPlayer
  declare player: ChatPlayer | null
  declare hostInfo: HostInfo
  declare noWebrtcJoin?: boolean
  declare changedBlockHandler: ChangedBlockHandler | null | undefined
  declare lightDepths: number[][]
  declare addParticles: Particles
  declare grassID: number
  declare stoneID: number
  declare dirtID: number
  declare woodID: number
  declare redflowerID: number
  declare yellowflowerID: number
  declare waterID: number
  declare bushID: number
  declare rockID: number
  declare bedrockID: number
  declare sandID: number
  declare gravelID: number
  declare treeID: number
  declare leafID: number
  declare redmushroomID: number
  declare brownmushroomID: number
  declare lavaID: number
  declare rockGoldID: number
  declare rockbronzeID: number
  declare rockcoalID: number
  declare goldID: number
  declare spongeID: number
  declare glassID: number
  declare colorBlockArray: number[]
  declare emptySpongeID: number
  declare waterHackID: number
  declare soundArray: (SoundSpec | null)[]
  declare blockArray: number[]
  declare steveArray: Steve[]
  declare setName?: (name: string) => void

  declare getBrightness: (x: number, y: number, z: number) => number
  declare addBlockCheckLit: (x: number, y: number, z: number) => void
  declare removeBlockCheckLit: (x: number, y: number, z: number) => number
  declare setPlayerPosition: (position: number[]) => void
  declare updateResetPosition: () => void
  declare applyResetPosition: () => void
  declare spawnSteve: () => void
  declare checkWaterBelowAdd: (x: number, y: number, z: number) => void
  declare checkWaterHackBelowDestroy: (x: number, y: number, z: number) => void
  declare shouldWaterHaveSurface: (x: number, y: number, z: number) => boolean
  declare addWater: (x: number, y: number, z: number) => boolean
  declare addLava: (x: number, y: number, z: number) => void
  declare checkNeighbours: (x: number, y: number, z: number, checkSponge: boolean) => void
  declare checkNeighboursAsWater: (x: number, y: number, z: number) => void
  declare checkNeighboursAsLava: (x: number, y: number, z: number) => void
  declare flagToGrowGrass: (x: number, y: number, z: number) => void
  declare flagToRemoveGrass: (x: number, y: number, z: number) => void
  declare checkBelowFoilage: (x: number, y: number, z: number) => void
  declare checkAboveFoilage: (x: number, y: number, z: number) => void
  declare checkDownForGrass: (x: number, y: number, z: number) => void
  declare checkDownForDirt: (x: number, y: number, z: number) => void
  declare checkDownSandGravel: (x: number, y: number, z: number, blockId: number) => void
  declare checkUpForBlocker: (x: number, y: number, z: number) => number
  declare updateRemainingSponges: () => void
  declare checkAddSponge: (x: number, y: number, z: number, register?: boolean | null) => void
  declare checkRemoveSponge: (x: number, y: number, z: number) => void
  declare onHostDisconnect: () => void
  declare onHostFull: () => void
  declare onKicked: () => void
  declare addPlayer: (
    x: number,
    y: number,
    z: number,
    name: string,
    id: number,
  ) => RemotePlayer
  declare getPlayerPosition: () => number[]
  declare getPlayerRotation: () => Vec3Like
  declare setBlock: (blockId: number, second: number | number[], y?: number, z?: number) => void
  declare addBlock: (
    blockId: number,
    second: number | number[],
    y?: unknown,
    z?: number,
  ) => boolean
  declare handleChangedBlocks: (blocks: Record<string, ChangedBlock>) => void
  declare syncSavedWorld: () => void
  declare setBlockTilesArray: (
    blockId: number,
    second: number | number[],
    y?: number,
    z?: number,
  ) => void
  declare updateChatLog: (lines: ChatLine[]) => void

  constructor() {
    Game.instance ||= this
    return Game.instance!
  }

  static getInstance(): Game {
    if (Game.instance === undefined) {
      Game.instance = new Game()
    }
    return Game.instance!
  }

  initialize(options: GameOptions): void {
    const self = this
    this.playerSpawned = false
    this.worldGenerated = false
    this.worldInitialized = false
    this.client = null
    this.network = options.network
    this.soundPlayer = createSoundPlayer()

    const chunkSize = 32
    let worldSize = 128
    const waterLevel = 30
    let tiles: number[] | null = null
    let disconnected = false
    let kicked = false

    const loadingScreen = createLoadingScreen()
    let worker: Worker | undefined

    if (Math.round(options.seed) === options.seed) {
      this.player = options.player !== undefined ? options.player : null
      const searchParams = new URLSearchParams(window.location.search)
      const sizeParam = searchParams.get('size')
      if (sizeParam === 'small') {
        worldSize = 128
      }
      if (sizeParam === 'normal') {
        worldSize = 256
      }
      if (sizeParam === 'huge') {
        worldSize = 512
      }
      if (SaveGame.getInstance().gameSaved()) {
        worldSize = SaveGame.getInstance().getWorldSize()
      } else {
        SaveGame.getInstance().setWorldSize(worldSize)
      }

      if (typeof Worker !== 'undefined') {
        if (worker === undefined) {
          worker = new Worker('assets/js/RandomLevelWorker.js')
          worker.postMessage({
            worldSize: worldSize,
            seed: options.seed,
          })
          loadingScreen.show()
        }
        worker.onmessage = function (event: MessageEvent<WorkerData>): void {
          const data = event.data
          loadingScreen.task = data.string
          loadingScreen.percent = data.percent
          loadingScreen.tick()
          if (data.tiles != null) {
            tiles = data.tiles
            self.worldGenerated = true
            if (self.client == null) {
              if (SaveGame.getInstance().gameSaved()) {
                self.syncSavedWorld()
                initializeWorld()
              } else {
                initializeWorld()
              }
            } else if (self.client) {
              if (self.hostInfo) {
                if (self.hostInfo.numberOfChangedBlocks! <= 0) {
                  initializeWorld()
                } else {
                  self.client.broadcast({
                    type: 'requestChanges',
                    from: self.client.state.changedBlocks.length,
                  })
                }
              } else {
                initializeWorld()
              }
            }
          }
        }
      } else {
        console.log('No worker support.')
      }

      const center = worldSize * 0.5
      const grassDelayMin = 8000
      const grassDelayMax = 24000
      const dirtDelayMin = 8000
      const dirtDelayMax = 24000
      const foliageDelayMin = 3000
      const foliageDelayMax = 12000

      const playerStart = [center + 0.5, 48, center + 0.5]
      const engineOptions: NoaOptions = {
        chunkSize: chunkSize,
        chunkAddDistance: 7,
        chunkRemoveDistance: 8,
        blockTestDistance: 6,
        playerStart: playerStart,
        playerHeight: 1.8,
        texturePath: 'assets/textures/',
        useAO: false,
        stickyPointerLock: true,
      }

      this.lightDepths = new Array(worldSize)
      for (let x = 0; x < worldSize; x++) {
        this.lightDepths[x] = new Array(worldSize)
      }

      let settings: NoaSettings = {
        music: false,
        sound: true,
        invert: false,
        fps: false,
        drawDistance: 0,
        forward: 'W',
        left: 'A',
        backward: 'S',
        right: 'D',
        jump: '<space>',
        build: 'B',
        chat: 'T',
        fog: 'F',
        saveLoc: '<enter>',
        loadLoc: 'R',
        username: '',
      }
      const storedSettings = JSON.parse(localStorage.getItem('settings') as string) as
        | StoredSettings
        | null
      if (storedSettings != null && !storedSettings.back) {
        settings = storedSettings
      }

      const bindings: Record<string, string> = {
        forward: settings.forward,
        left: settings.left,
        backward: settings.backward,
        right: settings.right,
        fire: '<mouse 1>',
        'mid-fire': '<mouse 2>',
        'alt-fire': '<mouse 3>',
        jump: settings.jump,
        build: settings.build,
        chat: settings.chat,
        fog: settings.fog,
        saveLoc: settings.saveLoc,
        loadLoc: settings.loadLoc,
        spawnSteve: 'G',
      }
      engineOptions.bindings = bindings
      engineOptions.settings = settings
      this.soundPlayer.musicOn = settings.music
      this.soundPlayer.soundOn = settings.sound

      const engine = createNoa(engineOptions)
      engine.settings = settings
      const entities = engine.entities as typeof engine.entities & {
        hasPhysics?: (id: number) => boolean
        getPhysicsBody?: (id: number) => {
          aabb?: { setPosition(position: number[]): unknown }
          gravityMultiplier?: number
        } | null
        getMovement?: (id: number) => {
          airJumps: number
          jumpImpulse: number
          jumpForce: number
          maxSpeed: number
        } | null
      }
      const playerMovement = entities.getMovement?.(engine.playerEntity)
      if (playerMovement !== null && playerMovement !== undefined) {
        playerMovement.airJumps = 0
        playerMovement.jumpImpulse = 11
        playerMovement.jumpForce = 6.5
        playerMovement.maxSpeed = 6
      }
      const playerBody = entities.getPhysicsBody?.(engine.playerEntity)
      if (playerBody !== null && playerBody !== undefined) {
        playerBody.gravityMultiplier = 4.2
      }
      if (entities.setPhysicsInterpolation === undefined) {
        entities.setPhysicsInterpolation = function (): void {}
      }
      if (entities.setPosition === undefined) {
        entities.setPosition = function (id: number, pos: number[] | number, y = 0, z = 0): void {
          const position = typeof pos === 'number' ? [pos, y, z] : pos
          const data = entities.getPositionData(id) as unknown as {
            position: number[]
            renderPosition: number[]
            width: number
            setPosition(x: number, y: number, z: number): void
          }
          data.setPosition(position[0], position[1], position[2])
          data.renderPosition[0] = position[0]
          data.renderPosition[1] = position[1]
          data.renderPosition[2] = position[2]
          if (entities.hasPhysics?.(id) === true) {
            const body = entities.getPhysicsBody?.(id)
            body?.aabb?.setPosition([position[0] - data.width / 2, position[1], position[2] - data.width / 2])
          }
        }
      }
      engine.setPaused(true)
      engine.worldSize = worldSize
      engine.worldHeight = 64
      engine.waterLevel = waterLevel
      engine.time = 0
      engine.rendering._camera.minZ = 0.1
      engine.rendering._camera.fov = Math.PI * 70 / 180
      engine.rendering._scene.fogColor = new BabylonLib.Color3(0.9, 0.95, 1)
      engine.rendering._scene.fogMode = BabylonLib.Scene.FOGMODE_EXP2
      engine.rendering._scene.fogDensity = 0.002
      engine.rendering._scene.clearColor = engine.rendering._scene.fogColor as unknown as BabylonLib.Color4
      if (this.hostInfo) {
        engine.hostInfo = this.hostInfo
      } else {
        engine.hostInfo = {
          maxPlayers: this.player!.network!.maxPlayers,
        }
      }

      const inventory = createInventory(engine)
      const buildMenu = createBuildMenu(inventory)
      const pauseMenu = createPauseMenu(engine, options.singlePlayer)
      const connectionOverlay = createConnectionOverlay(engine)
      this.addParticles = createParticles(engine)
      let chosenBlock = inventory.currentId - 1

      let chatLog: Chat | undefined
      let skyMesh: SkyMesh | undefined
      let fastQueue: ScheduledTask[]
      let fastQueueLast: number
      let slowQueue: ScheduledTask[]
      let slowQueueLast: number

      engine.on('tick', function (delta: number): void {
        engine.time += delta
        if (self.player != null && chatLog!.player == null) {
          chatLog!.player = self.player
        }
        if (chatLog) {
          chatLog.tick()
        }
        if (connectionOverlay && connectionOverlay.isOpen) {
          connectionOverlay.tick()
        }
        if (skyMesh) {
          skyMesh.material.diffuseTexture.uOffset = engine.time * 2e-7
        }
        if (self.steveArray) {
          for (let index = 0; index < self.steveArray.length; index++) {
            const steve = self.steveArray[index]!
            steve.tick(delta)
            if (steve.state.shouldRemove) {
              steve.remove()
              self.steveArray.splice(index, 1)[0] = null as unknown as Steve
            }
          }
        }
        if (engine.time > fastQueueLast + 250) {
          const tasks = fastQueue.slice()
          fastQueue.length = 0
          for (let index = 0; index < tasks.length; index++) {
            const task = tasks[index]
            task.func.apply(task, task.args)
          }
          fastQueueLast = engine.time
        }
        if (engine.time > slowQueueLast + 1500) {
          const tasks = slowQueue.slice()
          slowQueue.length = 0
          for (let index = 0; index < tasks.length; index++) {
            const task = tasks[index]
            task.func.apply(task, task.args)
          }
          slowQueueLast = engine.time
        }
      })

      this.getBrightness = function (x: number, y: number, z: number): number {
        if (x < 0 || z < 0 || y < 0 || x >= worldSize - 1 || z >= worldSize - 1) {
          if (y >= waterLevel) {
            return 1
          }
          return 0.6
        }
        if (y >= self.lightDepths[x][z] + 1) {
          return 1
        }
        return 0.6
      }
      engine.getBrightness = this.getBrightness

      this.addBlockCheckLit = function (this: Game, x: number, y: number, z: number): void {
        const depth = this.lightDepths[x][z]
        if (y >= depth) {
          if (Math.floor(y / chunkSize) !== Math.floor(depth / chunkSize)) {
            const block = engine.world.getBlockID(x, depth, z)
            engine.world.setBlockID(0, x, depth, z)
            engine.world.setBlockID(block, x, depth, z)
          }
          this.lightDepths[x][z] = y
        }
      }

      this.removeBlockCheckLit = function (this: Game, x: number, y: number, z: number): number {
        const depth = this.lightDepths[x][z]
        if (y >= depth) {
          let block = 0
          let scanY = y
          while (
            (block === 0 ||
              block === this.redflowerID ||
              block === this.yellowflowerID ||
              block === this.bushID ||
              block === this.redmushroomID ||
              block === this.brownmushroomID ||
              block === this.glassID ||
              block === this.leafID ||
              block === this.emptySpongeID) &&
            scanY >= 0
          ) {
            scanY -= 1
            block = engine.world.getBlockID(x, scanY, z)
          }
          if (Math.floor(scanY / chunkSize) !== Math.floor(depth / chunkSize)) {
            engine.world.setBlockID(0, x, scanY, z)
            engine.world.setBlockID(block, x, scanY, z)
          }
          this.lightDepths[x][z] = scanY
          return 1
        }
        return 0.6
      }

      function spawnPlayer(): void {
        let spawnFromHost = false
        if (self.hostInfo && self.hostInfo.spawnPoint != null && self.hostInfo.spawnPoint != null) {
          spawnFromHost = true
        }
        let hit: { position: number[] } | null = null
        if (spawnFromHost) {
          const spawnPoint = self.hostInfo.spawnPoint!
          engine.entities.setPosition(
            engine.playerEntity,
            spawnPoint.x,
            spawnPoint.y,
            spawnPoint.z,
          )
        } else {
          let found = 0
          let attempts = 0
          while (found < waterLevel && attempts < 50) {
            const x =
              Math.floor(center - worldSize / 4 + Math.random() * (worldSize / 2)) + 0.5
            const z =
              Math.floor(center - worldSize / 4 + Math.random() * (worldSize / 2)) + 0.5
            hit = engine.pick([x, 100, z], [0, -1, 0], 1000, true)
            if (hit != null) {
              found = hit.position[1]
            }
            ++attempts
          }
          if (attempts >= 50) {
            setTimeout(spawnPlayer, 100)
            return
          }
          engine.entities.setPosition(
            engine.playerEntity,
            hit!.position[0],
            hit!.position[1] + 1,
            hit!.position[2],
          )
        }
        loadingScreen.hide()
        self.updateResetPosition()
        self.playerSpawned = true
        setTimeout(function () {
          engine.entities.setPhysicsInterpolation(engine.playerEntity, true)
        }, 100)
      }

      skyMesh = createSkyMesh(engine)
      registerDayNight(engine)
      registerSounds(engine, chunkSize)
      const createCrosshatchMesh: (engine: Noa) => FoliageMesh = createFoliageMesh
      const createWaterSurfaceMesh: (engine: Noa) => WaterMesh = createWaterMesh

      const opaqueMaterials = [
        'grass',
        'dirt',
        'grass_dirt',
        'stone',
        'wood',
        'rock',
        'bedrock',
        'sand',
        'gravel',
        'tree_top',
        'tree_side',
        'lava',
        'rock_gold',
        'rock_bronze',
        'rock_coal',
        'gold',
        'sponge',
        'color0',
        'color1',
        'color2',
        'color3',
        'color4',
        'color5',
        'color6',
        'color7',
        'color8',
        'color9',
        'color10',
        'color11',
        'color12',
        'color13',
        'color14',
        'color15',
      ]
      const transparentMaterials = [
        'leaves_opaque',
        'glass',
        'water',
        'bush',
        'red_flower',
        'yellow_flower',
        'red_mushroom',
        'brown_mushroom',
      ]
      let materialName = ''
      for (let index = 0; index < opaqueMaterials.length; index++) {
        let color: number[] | null = null
        materialName = opaqueMaterials[index]
        if (materialName === 'lava') {
          color = [0.4, 0, 0, 0.95]
        }
        engine.registry.registerMaterial(materialName, color, materialName + '.png')
      }
      for (let index = 0; index < transparentMaterials.length; index++) {
        let color: number[] | null = null
        materialName = transparentMaterials[index]
        if (materialName === 'water') {
          color = [0, 0, 0.4, 0.85]
        }
        engine.registry.registerMaterial(materialName, color, materialName + '.png', true)
      }
      engine.registry.registerMaterial('empty_sponge', [0, 0, 0, 0], null, true)

      const foliageBlocks: number[] = []
      const foliageIds: (number | null)[] = [null, null, null, 8, 5, 6, 15, 16]
      let material: BabylonLib.StandardMaterial
      for (let index = 3; index < 8; index++) {
        const name = transparentMaterials[index]
        const mesh = createCrosshatchMesh(engine)
        material = engine.rendering.makeStandardMaterial(name + 'Mat')
        material.diffuseTexture = new BabylonLib.Texture(
          'assets/textures/' + name + '.png',
          scene,
          true,
          true,
          1,
        )
        material.diffuseTexture!.hasAlpha = true
        material.diffuseTexture!.getAlphaFromRGB = true
        mesh.material = material
        const blockId = foliageIds[index]!
        const registered = engine.registry.registerBlock(blockId, {
          material: [null, name, null, null, null, null],
          opaque: false,
          blockMesh: mesh,
        })
        foliageBlocks.push(registered)
      }

      this.grassID = engine.registry.registerBlock(1, { material: ['grass', 'dirt', 'grass_dirt'] })
      this.stoneID = engine.registry.registerBlock(2, { material: 'stone' })
      this.dirtID = engine.registry.registerBlock(3, { material: 'dirt' })
      this.woodID = engine.registry.registerBlock(4, { material: 'wood' })
      this.redflowerID = foliageBlocks[1]
      this.yellowflowerID = foliageBlocks[2]
      this.waterID = engine.registry.registerBlock(7, {
        material: 'water',
        opaque: false,
        solid: false,
        fluid: true,
        fluidDensity: 1,
        viscosity: 0.5,
      })
      this.bushID = foliageBlocks[0]
      this.rockID = engine.registry.registerBlock(9, { material: 'rock' })
      this.bedrockID = engine.registry.registerBlock(10, { material: 'bedrock' })
      this.sandID = engine.registry.registerBlock(11, { material: 'sand' })
      this.gravelID = engine.registry.registerBlock(12, { material: 'gravel' })
      this.treeID = engine.registry.registerBlock(13, {
        material: ['tree_top', 'tree_top', 'tree_side'],
      })
      this.leafID = engine.registry.registerBlock(14, {
        material: 'leaves_opaque',
        opaque: false,
      })
      this.redmushroomID = foliageBlocks[3]
      this.brownmushroomID = foliageBlocks[4]
      this.lavaID = engine.registry.registerBlock(17, {
        material: 'lava',
        solid: false,
        fluid: true,
        fluidDensity: 1,
        viscosity: 0.5,
      })
      this.rockGoldID = engine.registry.registerBlock(18, { material: 'rock_gold' })
      this.rockbronzeID = engine.registry.registerBlock(19, { material: 'rock_bronze' })
      this.rockcoalID = engine.registry.registerBlock(20, { material: 'rock_coal' })
      this.goldID = engine.registry.registerBlock(21, { material: 'gold' })
      this.spongeID = engine.registry.registerBlock(22, { material: 'sponge' })
      this.glassID = engine.registry.registerBlock(23, {
        material: 'glass',
        opaque: false,
      })
      this.colorBlockArray = []
      for (let index = 0; index < 16; index++) {
        const blockId = engine.registry.registerBlock(24 + index, {
          material: 'color' + index,
        })
        this.colorBlockArray.push(blockId)
      }
      this.emptySpongeID = engine.registry.registerBlock(40, {
        material: 'empty_sponge',
        opaque: false,
        solid: false,
      })

      const waterMesh = createWaterSurfaceMesh(engine)
      material = engine.rendering.makeStandardMaterial(materialName + 'Mat')
      material.diffuseTexture = engine.waterTexture
      material.alpha = 0.85
      material.useAlphaFromDiffuseTexture = true
      material.backFaceCulling = false
      material.disableLighting = true
      material.emissiveColor = new BabylonLib.Color3(0.6, 0.6, 0.6)
      waterMesh.material = material
      this.waterHackID = engine.registry.registerBlock(41, {
        material: [null, 'water', null, null, null, null],
        opaque: false,
        solid: false,
        fluid: true,
        fluidDensity: 1,
        viscosity: 0.5,
        blockMesh: waterMesh,
      })

      this.soundArray = [
        null,
        { id: 'grass', volume: 0.9, pitch: 1 },
        { id: 'stone', volume: 1, pitch: 1 },
        { id: 'grass', volume: 0.8, pitch: 1 },
        { id: 'wood', volume: 1, pitch: 1 },
        null,
        null,
        null,
        null,
        { id: 'stone', volume: 1, pitch: 1 },
        null,
        { id: 'gravel', volume: 0.8, pitch: 1 },
        { id: 'gravel', volume: 0.8, pitch: 1 },
        { id: 'wood', volume: 1, pitch: 1 },
        { id: 'grass', volume: 1, pitch: 0.4 },
        null,
        null,
        null,
        { id: 'stone', volume: 1, pitch: 1 },
        { id: 'stone', volume: 1, pitch: 1 },
        { id: 'stone', volume: 1, pitch: 1 },
        { id: 'metal', volume: 0.7, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 0.9 },
        { id: 'metal', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
        { id: 'cloth', volume: 1, pitch: 1 },
      ]
      this.blockArray = [
        this.grassID,
        this.stoneID,
        this.dirtID,
        this.woodID,
        this.redflowerID,
        this.yellowflowerID,
        this.waterID,
        this.bushID,
        this.rockID,
        this.bedrockID,
        this.sandID,
        this.gravelID,
        this.treeID,
        this.leafID,
        this.redmushroomID,
        this.brownmushroomID,
        this.lavaID,
        this.rockGoldID,
        this.rockbronzeID,
        this.rockcoalID,
        this.goldID,
        this.spongeID,
        this.glassID,
      ]
      for (let index = 0; index < this.colorBlockArray.length; index++) {
        this.blockArray.push(this.colorBlockArray[index])
      }

      const hotbar = createHotbar(engine, this.blockArray)
      hotbar.setBlock(chosenBlock)

      window.addEventListener('beforeunload', function (event: BeforeUnloadEvent): void {
        if (!!self.playerSpawned && !disconnected && !kicked) {
          event.preventDefault()
          event.returnValue = ''
        }
      })

      function handleMouseWheel(event: MouseWheelLikeEvent): void {
        if (event.ctrlKey) {
          event.preventDefault()
        }
      }
      document.addEventListener('mousewheel', handleMouseWheel as EventListener, false)
      document.addEventListener('DOMMouseScroll', handleMouseWheel as EventListener, false)

      engine.inputs.down.on('fire', function (): void {
        if (engine.targetedBlock) {
          const event: FireEvent = {
            targetedBlockBlockID: engine.targetedBlock.blockID,
            targetedBlockPosition: engine.targetedBlock.position,
            targetedBlockAdjacentPosition: engine.targetedBlock.adjacent,
            chosenBlock: chosenBlock,
            addMode: engine.addMode,
          }
          if (engine.addMode) {
            event.localPlayer = true
          }
          const handled = self.handleFireEvent(event)
          delete event.localPlayer
          if (self.player != null && handled) {
            self.player.emitFireEvent(event)
          }
        }
      })

      engine.inputs.down.on('mid-fire', function (): void {
        if (engine.targetedBlock) {
          let blockId = engine.targetedBlock.blockID
          if (blockId === self.rockcoalID || blockId === self.rockbronzeID || blockId === self.rockGoldID) {
            return
          }
          if (blockId === 1) {
            blockId = 3
          }
          inventory.pick(blockId)
          chosenBlock = blockId - 1
          hotbar.setBlock(chosenBlock)
        }
      })

      engine.inputs.down.on('alt-fire', function (): void {
        if (engine.addMode) {
          engine.addMode = false
        } else {
          engine.addMode = true
          hotbar.setBlock(chosenBlock)
        }
        engine.resetTargetBlock()
        engine.emit('targetBlockChanged', engine.targetedBlock)
      })

      let keyReleased = true
      document.addEventListener(
        'keydown',
        function (event: KeyboardEvent): void {
          const code = event.keyCode
          if (code === 8) {
            event.preventDefault()
          }
          if (event.ctrlKey) {
            event.preventDefault()
          }
          if (!connectionOverlay.isOpen && keyReleased) {
            keyReleased = false
            if (code === 27 && chatLog!.isOpen) {
              chatLog!.close()
            } else {
              if (code === 27) {
                if (pauseMenu.isOpen) {
                  pauseMenu.close()
                } else {
                  pauseMenu.open()
                  if (buildMenu.isOpen) {
                    buildMenu.close()
                  }
                }
              }
              if (!pauseMenu.isOpen && (!chatLog || !chatLog.isOpen) && code >= 49 && code <= 57) {
                const index = code - 49
                inventory.setIndex(index)
                chosenBlock = inventory.currentId - 1
                hotbar.setBlock(chosenBlock)
              }
            }
          }
        },
        false,
      )
      document.addEventListener(
        'keyup',
        function (): void {
          keyReleased = true
        },
        false,
      )

      engine.inputs.down.on('build', function (): void {
        if (!pauseMenu.isOpen && !(chatLog && chatLog.isOpen)) {
          buildMenu.open()
        }
      })
      engine.inputs.down.on('chat', function (): void {
        if (!pauseMenu.isOpen && !(chatLog && chatLog.isOpen)) {
          if (buildMenu.isOpen) {
            buildMenu.close()
          }
          chatLog!.open()
        }
      })
      engine.inputs.down.on('fog', function (): void {
        if (!pauseMenu.isOpen && !(chatLog && chatLog.isOpen)) {
          cycleDrawDistance()
        }
      })
      engine.inputs.down.on('saveLoc', function (): void {
        if (!pauseMenu.isOpen && !(chatLog && chatLog.isOpen)) {
          self.updateResetPosition()
        }
      })
      engine.inputs.down.on('loadLoc', function (): void {
        if (!pauseMenu.isOpen && !(chatLog && chatLog.isOpen)) {
          self.applyResetPosition()
        }
      })
      engine.inputs.down.on('spawnSteve', function (): void {
        if (!pauseMenu.isOpen && !(chatLog && chatLog.isOpen)) {
          self.spawnSteve()
        }
      })

      let pointerLockSeen = false
      document.addEventListener(
        'pointerlockchange',
        function (): void {
          let chatIsOpen = false
          if (chatLog) {
            chatIsOpen = chatLog.isOpen
          }
          if (
            document.pointerLockElement != null ||
            !pointerLockSeen ||
            buildMenu.isOpen ||
            chatIsOpen ||
            connectionOverlay.isOpen
          ) {
            pointerLockSeen = true
            engine.inputs.state.forward = false
            engine.inputs.state.backward = false
            engine.inputs.state.left = false
            engine.inputs.state.right = false
            if (chatIsOpen && keyReleased) {
              chatLog!.close()
            }
          } else {
            pauseMenu.open()
          }
        },
        false,
      )

      window.addEventListener('resize', function (): void {
        pauseMenu.resize()
        loadingScreen.resize()
        connectionOverlay.resize()
        inventory.resize()
        if (chatLog) {
          chatLog.resize()
        }
        if (engine.version) {
          engine.version.resize()
        }
        buildMenu.resize()
      })

      engine.on('setPreviewBlock', function (blockId: number): void {
        chosenBlock = blockId - 1
        hotbar.setBlock(chosenBlock)
      })

      const resetPosition = {
        position: [playerStart[0], playerStart[1], playerStart[2]],
        rotation: [0, 0, 0],
      }
      this.setPlayerPosition = function (position: number[]): void {
        const playerEntity = engine.playerEntity
        engine.entities.setPhysicsInterpolation(playerEntity, false)
        engine.entities.setPosition(playerEntity, position[0], position[1] + 0.5, position[2])
        setTimeout(function () {
          engine.entities.setPhysicsInterpolation(playerEntity, true)
        }, 100)
      }
      this.updateResetPosition = function (): void {
        const playerEntity = engine.playerEntity
        const position = engine.entities.getPosition(playerEntity)
        resetPosition.position[0] = position[0]
        resetPosition.position[1] = position[1]
        resetPosition.position[2] = position[2]
        resetPosition.rotation[0] = 0
        resetPosition.rotation[1] = engine.rendering._rotationHolder.rotation.y
        resetPosition.rotation[2] = 0
        self.applyResetPosition()
      }
      this.applyResetPosition = function (): void {
        engine.entities.setPhysicsInterpolation(engine.playerEntity, false)
        const playerEntity = engine.playerEntity
        engine.entities.setPosition(
          playerEntity,
          resetPosition.position[0],
          resetPosition.position[1] + 0.5,
          resetPosition.position[2],
        )
        engine.rendering._rotationHolder.rotation.x = resetPosition.rotation[0]
        engine.rendering._rotationHolder.rotation.y = resetPosition.rotation[1]
        engine.rendering._rotationHolder.rotation.z = resetPosition.rotation[2]
        setTimeout(function () {
          engine.entities.setPhysicsInterpolation(engine.playerEntity, true)
        }, 100)
      }

      this.steveArray = []
      this.spawnSteve = function (): void {
        const positionData = engine.entities.getPositionData(engine.playerEntity)
        const x = positionData.position[0]
        const y = positionData.position[1] + 0.5
        const z = positionData.position[2]
        const steve = createSteve(engine, x, y, z)
        self.steveArray.push(steve)
      }

      fastQueue = []
      fastQueueLast = 0
      function scheduleFast(func: (...args: any[]) => void, args: any[]): void {
        fastQueue.push({ func: func, args: args })
      }
      slowQueue = []
      slowQueueLast = 0
      function scheduleSlow(func: (...args: any[]) => void, args: any[]): void {
        slowQueue.push({ func: func, args: args })
      }

      this.checkWaterBelowAdd = function (this: Game, x: number, y: number, z: number): void {
        let blockId = this.waterID
        if (this.shouldWaterHaveSurface(x, y, z)) {
          blockId = this.waterHackID
        }
        this.setBlock(blockId, x, y, z)
        const west = engine.world.getBlockID(x - 1, y, z)
        const east = engine.world.getBlockID(x + 1, y, z)
        const south = engine.world.getBlockID(x, y, z + 1)
        const north = engine.world.getBlockID(x, y, z - 1)
        if (west === this.waterID || west === this.waterHackID) {
          blockId = this.waterID
          const above = engine.world.getBlockID(x - 1, y + 1, z)
          if (this.shouldWaterHaveSurface(x - 1, y, z) && above !== 0) {
            blockId = this.waterHackID
          }
          this.setBlock(blockId, x - 1, y, z)
        }
        if (east === this.waterID || east === this.waterHackID) {
          blockId = this.waterID
          const above = engine.world.getBlockID(x + 1, y + 1, z)
          if (this.shouldWaterHaveSurface(x + 1, y, z) && above !== 0) {
            blockId = this.waterHackID
          }
          this.setBlock(blockId, x + 1, y, z)
        }
        if (south === this.waterID || south === this.waterHackID) {
          blockId = this.waterID
          const above = engine.world.getBlockID(x, y + 1, z + 1)
          if (this.shouldWaterHaveSurface(x, y, z + 1) && above !== 0) {
            blockId = this.waterHackID
          }
          this.setBlock(blockId, x, y, z + 1)
        }
        if (north === this.waterID || north === this.waterHackID) {
          blockId = this.waterID
          const above = engine.world.getBlockID(x, y + 1, z - 1)
          if (this.shouldWaterHaveSurface(x, y, z - 1) && above !== 0) {
            blockId = this.waterHackID
          }
          this.setBlock(blockId, x, y, z - 1)
        }
      }

      this.checkWaterHackBelowDestroy = function (
        this: Game,
        x: number,
        y: number,
        z: number,
      ): void {
        if (engine.world.getBlockID(x, y, z) === this.waterHackID) {
          this.addBlock(this.waterID, x, y, z)
        }
        let blockId: number
        const west = engine.world.getBlockID(x - 1, y, z)
        const east = engine.world.getBlockID(x + 1, y, z)
        const south = engine.world.getBlockID(x, y, z + 1)
        const north = engine.world.getBlockID(x, y, z - 1)
        if (west === this.waterID || west === this.waterHackID) {
          blockId = this.waterID
          const above = engine.world.getBlockID(x - 1, y + 1, z)
          if (this.shouldWaterHaveSurface(x - 1, y, z) && above !== 0) {
            blockId = this.waterHackID
          }
          this.setBlock(blockId, x - 1, y, z)
        }
        if (east === this.waterID || east === this.waterHackID) {
          blockId = this.waterID
          const above = engine.world.getBlockID(x + 1, y + 1, z)
          if (this.shouldWaterHaveSurface(x + 1, y, z) && above !== 0) {
            blockId = this.waterHackID
          }
          this.setBlock(blockId, x + 1, y, z)
        }
        if (south === this.waterID || south === this.waterHackID) {
          blockId = this.waterID
          const above = engine.world.getBlockID(x, y + 1, z + 1)
          if (this.shouldWaterHaveSurface(x, y, z + 1) && above !== 0) {
            blockId = this.waterHackID
          }
          this.setBlock(blockId, x, y, z + 1)
        }
        if (north === this.waterID || north === this.waterHackID) {
          blockId = this.waterID
          const above = engine.world.getBlockID(x, y + 1, z - 1)
          if (this.shouldWaterHaveSurface(x, y, z - 1) && above !== 0) {
            blockId = this.waterHackID
          }
          this.setBlock(blockId, x, y, z - 1)
        }
      }

      this.shouldWaterHaveSurface = function (this: Game, x: number, y: number, z: number): boolean {
        const above = engine.world.getBlockID(x, y + 1, z)
        const west = engine.world.getBlockID(x - 1, y + 1, z)
        const east = engine.world.getBlockID(x + 1, y + 1, z)
        const south = engine.world.getBlockID(x, y + 1, z + 1)
        const north = engine.world.getBlockID(x, y + 1, z - 1)
        return (
          (above === 0 || west === 0 || east === 0 || south === 0 || north === 0) &&
          above !== this.waterID &&
          west !== this.waterID &&
          east !== this.waterID &&
          south !== this.waterID &&
          north !== this.waterID &&
          above !== this.waterHackID &&
          west !== this.waterHackID &&
          east !== this.waterHackID &&
          south !== this.waterHackID &&
          north !== this.waterHackID
        )
      }

      this.addWater = function (this: Game, x: number, y: number, z: number): boolean {
        if (x < 0 || x >= engine.worldSize - 1 || z < 0 || z >= engine.worldSize - 1) {
          return false
        }
        let blockId = this.waterID
        const above = engine.world.getBlockID(x, y + 1, z)
        if (
          this.shouldWaterHaveSurface(x, y, z) &&
          above !== 0 &&
          above !== this.emptySpongeID
        ) {
          blockId = this.waterHackID
        }
        this.addBlock(this.waterID, x, y, z)
        if (blockId !== this.waterID) {
          this.addBlock(blockId, x, y, z)
          const west = engine.world.getBlockID(x - 1, y, z)
          const east = engine.world.getBlockID(x + 1, y, z)
          const south = engine.world.getBlockID(x, y, z + 1)
          const north = engine.world.getBlockID(x, y, z - 1)
          const westAbove = engine.world.getBlockID(x - 1, y + 1, z)
          const eastAbove = engine.world.getBlockID(x + 1, y + 1, z)
          const southAbove = engine.world.getBlockID(x, y + 1, z + 1)
          const northAbove = engine.world.getBlockID(x, y + 1, z - 1)
          if (west === this.waterID && westAbove !== 0) {
            engine.setBlock(blockId, [x - 1, y, z])
            this.setBlockTilesArray(blockId, x - 1, y, z)
          }
          if (east === this.waterID && eastAbove !== 0) {
            engine.setBlock(blockId, [x + 1, y, z])
            this.setBlockTilesArray(blockId, x - 1, y, z)
          }
          if (south === this.waterID && southAbove !== 0) {
            engine.setBlock(blockId, [x, y, z + 1])
            this.setBlockTilesArray(blockId, x - 1, y, z)
          }
          if (north === this.waterID && northAbove !== 0) {
            engine.setBlock(blockId, [x, y, z - 1])
            this.setBlockTilesArray(blockId, x - 1, y, z)
          }
        }
        const below = engine.world.getBlockID(x, y - 1, z)
        if (below === this.grassID) {
          this.flagToRemoveGrass(x, y - 1, z)
        }
        if (below === this.lavaID) {
          this.setBlock(this.stoneID, x, y - 1, z)
        }
        if (below === this.waterHackID) {
          this.setBlock(this.waterID, x, y - 1, z)
        }
        return true
      }

      this.addLava = function (this: Game, x: number, y: number, z: number): void {
        this.addBlock(this.lavaID, x, y, z)
        const below = engine.world.getBlockID(x, y - 1, z)
        if (below === this.grassID) {
          this.flagToRemoveGrass(x, y - 1, z)
        }
        if (below === this.waterID) {
          this.setBlock(this.stoneID, x, y - 1, z)
        }
      }

      this.checkNeighbours = function (
        x: number,
        y: number,
        z: number,
        checkSponge: boolean,
      ): void {
        if (
          !(x < 0) &&
          !(x >= engine.worldSize - 1) &&
          !(z < 0) &&
          !(z >= engine.worldSize - 1) &&
          engine.world.getBlockID(x, y, z) === 0
        ) {
          const above = engine.world.getBlockID(x, y + 1, z)
          const west = engine.world.getBlockID(x - 1, y, z)
          const east = engine.world.getBlockID(x + 1, y, z)
          const south = engine.world.getBlockID(x, y, z + 1)
          const north = engine.world.getBlockID(x, y, z - 1)
          if (
            above === self.lavaID ||
            west === self.lavaID ||
            east === self.lavaID ||
            south === self.lavaID ||
            north === self.lavaID
          ) {
            setTimeout(function () {
              self.addLava(x, y, z)
              scheduleSlow(self.checkNeighboursAsLava, [x, y, z])
            }, 1500)
          }
          if (
            above === self.waterID ||
            west === self.waterID ||
            east === self.waterID ||
            south === self.waterID ||
            north === self.waterID ||
            above === self.waterHackID ||
            west === self.waterHackID ||
            east === self.waterHackID ||
            south === self.waterHackID ||
            north === self.waterHackID
          ) {
            setTimeout(function () {
              if (self.addWater(x, y, z)) {
                scheduleFast(self.checkNeighboursAsWater, [x, y, z])
              }
            }, 150)
          }
          if (checkSponge) {
            setTimeout(function () {
              self.checkWaterHackBelowDestroy(x, y - 1, z)
            }, 160)
          }
        }
      }

      this.checkNeighboursAsWater = function (x: number, y: number, z: number): void {
        if (
          !(x <= 0) &&
          !(x >= engine.worldSize - 1) &&
          !(z <= 0) &&
          !(z >= engine.worldSize - 1)
        ) {
          const below = engine.world.getBlockID(x, y - 1, z)
          const west = engine.world.getBlockID(x - 1, y, z)
          const east = engine.world.getBlockID(x + 1, y, z)
          const south = engine.world.getBlockID(x, y, z + 1)
          const north = engine.world.getBlockID(x, y, z - 1)
          if (below === 0 && self.addWater(x, y - 1, z)) {
            scheduleFast(self.checkNeighboursAsWater, [x, y - 1, z])
          }
          if (west === 0 && self.addWater(x - 1, y, z)) {
            scheduleFast(self.checkNeighboursAsWater, [x - 1, y, z])
          }
          if (east === 0 && self.addWater(x + 1, y, z)) {
            scheduleFast(self.checkNeighboursAsWater, [x + 1, y, z])
          }
          if (south === 0 && self.addWater(x, y, z + 1)) {
            scheduleFast(self.checkNeighboursAsWater, [x, y, z + 1])
          }
          if (north === 0 && self.addWater(x, y, z - 1)) {
            scheduleFast(self.checkNeighboursAsWater, [x, y, z - 1])
          }
        }
      }

      this.checkNeighboursAsLava = function (x: number, y: number, z: number): void {
        if (
          !(x < 0) &&
          !(x > engine.worldSize - 1) &&
          !(z < 0) &&
          !(z > engine.worldSize - 1)
        ) {
          const below = engine.world.getBlockID(x, y - 1, z)
          const west = engine.world.getBlockID(x - 1, y, z)
          const east = engine.world.getBlockID(x + 1, y, z)
          const south = engine.world.getBlockID(x, y, z + 1)
          const north = engine.world.getBlockID(x, y, z - 1)
          if (below === 0) {
            self.addLava(x, y - 1, z)
            scheduleSlow(self.checkNeighboursAsLava, [x, y - 1, z])
          }
          if (west === 0) {
            self.addLava(x - 1, y, z)
            scheduleSlow(self.checkNeighboursAsLava, [x - 1, y, z])
          }
          if (east === 0) {
            self.addLava(x + 1, y, z)
            scheduleSlow(self.checkNeighboursAsLava, [x + 1, y, z])
          }
          if (south === 0) {
            self.addLava(x, y, z + 1)
            scheduleSlow(self.checkNeighboursAsLava, [x, y, z + 1])
          }
          if (north === 0) {
            self.addLava(x, y, z - 1)
            scheduleSlow(self.checkNeighboursAsLava, [x, y, z - 1])
          }
        }
      }

      this.flagToGrowGrass = function (x: number, y: number, z: number): void {
        const delay = grassDelayMin + Math.random() * (grassDelayMax - grassDelayMin)
        setTimeout(function () {
          if (engine.world.getBlockID(x, y, z) === self.dirtID) {
            const blocker = self.checkUpForBlocker(x, y, z)
            if (
              blocker === 0 ||
              blocker === self.redflowerID ||
              blocker === self.yellowflowerID ||
              blocker === self.bushID ||
              blocker === self.redmushroomID ||
              blocker === self.brownmushroomID ||
              blocker === self.glassID ||
              blocker === self.leafID
            ) {
              self.setBlock(self.grassID, x, y, z)
            }
          }
        }, delay)
      }

      this.flagToRemoveGrass = function (x: number, y: number, z: number): void {
        const delay = dirtDelayMin + Math.random() * (dirtDelayMax - dirtDelayMin)
        setTimeout(function () {
          if (engine.world.getBlockID(x, y, z) === self.grassID) {
            const blocker = self.checkUpForBlocker(x, y, z)
            if (
              blocker !== 0 &&
              blocker !== self.redflowerID &&
              blocker !== self.yellowflowerID &&
              blocker !== self.bushID &&
              blocker !== self.redmushroomID &&
              blocker !== self.brownmushroomID &&
              blocker !== self.glassID &&
              blocker !== self.leafID
            ) {
              self.setBlock(self.dirtID, x, y, z)
            }
          }
        }, delay)
      }

      this.checkBelowFoilage = function (x: number, y: number, z: number): void {
        const delay = foliageDelayMin + Math.random() * (foliageDelayMax - foliageDelayMin)
        setTimeout(function () {
          const blockId = engine.world.getBlockID(x, y, z)
          if (
            blockId === self.redflowerID ||
            blockId === self.yellowflowerID ||
            blockId === self.bushID ||
            blockId === self.redmushroomID ||
            blockId === self.brownmushroomID
          ) {
            const below = engine.world.getBlockID(x, y - 1, z)
            if (below !== self.grassID && below !== self.dirtID) {
              self.setBlock(0, x, y, z)
              scheduleFast(self.checkNeighbours, [x, y, z])
            }
          }
        }, delay)
      }

      this.checkAboveFoilage = function (x: number, y: number, z: number): void {
        const delay = foliageDelayMin + Math.random() * (foliageDelayMax - foliageDelayMin)
        setTimeout(function () {
          const blockId = engine.world.getBlockID(x, y, z)
          if (
            (blockId === self.redflowerID ||
              blockId === self.yellowflowerID ||
              blockId === self.bushID ||
              blockId === self.redmushroomID ||
              blockId === self.brownmushroomID) &&
            self.getBrightness(x, y, z) < 1
          ) {
            self.setBlock(0, x, y, z)
            scheduleFast(self.checkNeighbours, [x, y, z])
            const above = engine.world.getBlockID(x, y + 1, z)
            if (above === self.sandID || above === self.gravelID) {
              self.checkDownSandGravel(x, y + 1, z, above)
            }
          }
        }, delay)
      }

      this.checkDownForGrass = function (this: Game, x: number, y: number, z: number): void {
        let block = 0
        let scanY = y
        while (
          (block === 0 ||
            block === this.redflowerID ||
            block === this.yellowflowerID ||
            block === this.bushID ||
            block === this.redmushroomID ||
            block === this.brownmushroomID ||
            block === this.glassID ||
            block === this.leafID) &&
          scanY >= 0
        ) {
          scanY -= 1
          block = engine.world.getBlockID(x, scanY, z)
          if (
            block === this.redflowerID ||
            block === this.yellowflowerID ||
            block === this.bushID ||
            block === this.redmushroomID ||
            block === this.brownmushroomID
          ) {
            self.checkAboveFoilage(x, scanY, z)
          }
        }
        if (block === this.grassID) {
          this.flagToRemoveGrass(x, scanY, z)
        }
      }

      this.checkDownForDirt = function (this: Game, x: number, y: number, z: number): void {
        let block = 0
        let scanY = y
        while (
          (block === 0 ||
            block === this.redflowerID ||
            block === this.yellowflowerID ||
            block === this.bushID ||
            block === this.redmushroomID ||
            block === this.brownmushroomID ||
            block === this.glassID ||
            block === this.leafID) &&
          scanY >= 0
        ) {
          scanY -= 1
          block = engine.world.getBlockID(x, scanY, z)
        }
        if (block === this.dirtID) {
          this.flagToGrowGrass(x, scanY, z)
        }
      }

      this.checkDownSandGravel = function (
        this: Game,
        x: number,
        y: number,
        z: number,
        blockId: number,
      ): void {
        let block = 0
        let scanY = y
        while (
          (block === 0 ||
            block === this.waterID ||
            block === this.waterHackID ||
            block === this.lavaID ||
            block === this.emptySpongeID) &&
          scanY >= 0
        ) {
          scanY -= 1
          block = engine.world.getBlockID(x, scanY, z)
        }
        if (block !== 0) {
          self.setBlock(0, x, y, z)
          self.setBlock(blockId, x, scanY + 1, z)
          const above = engine.world.getBlockID(x, y + 1, z)
          if (above === self.sandID || above === self.gravelID) {
            self.checkDownSandGravel(x, y + 1, z, above)
          }
          self.removeBlockCheckLit(x, y, z)
          self.checkNeighbours(x, y, z, false)
        }
      }

      this.checkUpForBlocker = function (this: Game, x: number, y: number, z: number): number {
        let block = 0
        let scanY = y
        while (
          (block === 0 ||
            block === this.redflowerID ||
            block === this.yellowflowerID ||
            block === this.bushID ||
            block === this.redmushroomID ||
            block === this.brownmushroomID ||
            block === this.glassID ||
            block === this.leafID) &&
          scanY < 64
        ) {
          scanY += 1
          block = engine.world.getBlockID(x, scanY, z)
        }
        return block
      }

      const sponges: Record<string, { x: number; y: number; z: number }> = {}
      this.updateRemainingSponges = function (): void {
        for (const key in sponges) {
          const sponge = sponges[key]
          self.checkAddSponge(sponge.x, sponge.y, sponge.z, false)
        }
      }
      this.checkAddSponge = function (
        x: number,
        y: number,
        z: number,
        register?: boolean | null,
      ): void {
        if (register || register == null) {
          sponges['s' + x + y + z] = { x: x, y: y, z: z }
        }
        const minX = Math.max(x - 2, 1)
        const maxX = Math.min(x + 2, worldSize - 3)
        const minZ = Math.max(z - 2, 1)
        const maxZ = Math.min(z + 2, worldSize - 3)
        for (let scanY = y - 2; scanY <= y + 2; scanY++) {
          for (let scanX = minX; scanX <= maxX; scanX++) {
            for (let scanZ = minZ; scanZ <= maxZ; scanZ++) {
              const block = engine.world.getBlockID(scanX, scanY, scanZ)
              if (block === self.waterID || block === 0) {
                self.setBlock(self.emptySpongeID, scanX, scanY, scanZ)
                self.removeBlockCheckLit(scanX, scanY, scanZ)
              }
            }
          }
        }
      }
      this.checkRemoveSponge = function (x: number, y: number, z: number): void {
        delete sponges['s' + x + y + z]
        const minX = Math.max(x - 2, 1)
        const maxX = Math.min(x + 2, worldSize - 3)
        const minZ = Math.max(z - 2, 1)
        const maxZ = Math.min(z + 2, worldSize - 3)
        for (let scanY = y - 2; scanY <= y + 2; scanY++) {
          for (let scanX = minX; scanX <= maxX; scanX++) {
            for (let scanZ = minZ; scanZ <= maxZ; scanZ++) {
              const edge =
                scanX === x - 2 || scanX === x + 2 || scanZ === z - 2 || scanZ === z + 2
              if (engine.world.getBlockID(scanX, scanY, scanZ) === self.emptySpongeID) {
                self.setBlock(0, scanX, scanY, scanZ)
                if (edge) {
                  scheduleFast(self.checkNeighbours, [scanX, scanY, scanZ])
                }
              }
            }
          }
        }
        self.updateRemainingSponges()
      }

      function cycleDrawDistance(): void {
        engine.settings.drawDistance++
        if (engine.settings.drawDistance > 3) {
          engine.settings.drawDistance = 0
        }
        applyDrawDistance(engine.settings.drawDistance)
        engine.emit('saveSettings')
      }
      engine.on('cycleDrawDistance', cycleDrawDistance)
      function applyDrawDistance(distance: number): void {
        engine.settings.drawDistance = distance
        switch (distance) {
          case 0:
            engine.rendering.fogWorld = 0.002
            engine.rendering.fogWater = 0.08
            engine.rendering.fogLava = 0.2
            engine.rendering._camera.maxZ = 800
            break
          case 1:
            engine.rendering.fogWorld = 0.008
            engine.rendering.fogWater = 0.08
            engine.rendering.fogLava = 0.2
            engine.rendering._camera.maxZ = 200
            break
          case 2:
            engine.rendering.fogWorld = 0.05
            engine.rendering.fogWater = 0.1
            engine.rendering.fogLava = 0.2
            engine.rendering._camera.maxZ = 50
            break
          case 3:
            engine.rendering.fogWorld = 0.2
            engine.rendering.fogWater = 0.2
            engine.rendering.fogLava = 0.2
            engine.rendering._camera.maxZ = 10
        }
        engine.rendering._camLocBlock += 1
      }
      applyDrawDistance(engine.settings.drawDistance)

      engine.on('toggleMusic', function (): void {
        if (engine.settings.music) {
          engine.settings.music = false
          self.soundPlayer.setMusicVolume(0)
        } else {
          engine.settings.music = true
          self.soundPlayer.setMusicVolume(1)
        }
        self.soundPlayer.musicOn = engine.settings.music
        engine.emit('saveSettings')
      })
      engine.on('toggleSound', function (): void {
        if (engine.settings.sound) {
          engine.settings.sound = false
        } else {
          engine.settings.sound = true
        }
        self.soundPlayer.soundOn = engine.settings.sound
        engine.emit('saveSettings')
      })
      engine.on('toggleInvertMouse', function (): void {
        if (engine.settings.invert) {
          engine.settings.invert = false
        } else {
          engine.settings.invert = true
        }
        engine.cameraControls.inverseY = engine.settings.invert
        engine.emit('saveSettings')
      })
      engine.on('toggleFps', function (): void {
        if (engine.settings.fps) {
          engine.settings.fps = false
        } else {
          engine.settings.fps = true
        }
        engine.version!.showFps = engine.settings.fps
        engine.version!.lastRedraw = 0
        engine.version!.redraw()
        engine.emit('saveSettings')
      })
      engine.on('saveSettings', function (): void {
        localStorage.setItem('settings', JSON.stringify(engine.settings))
      })

      setInterval(function (): void {
        if (self.player != null) {
          const positionData = engine.entities.getPositionData(engine.playerEntity)
          const rotation = engine.rendering._rotationHolder.rotation
          self.player.setPosition(
            {
              x: positionData.position[0],
              y: positionData.position[1],
              z: positionData.position[2],
            },
            rotation,
            self.playerSpawned,
          )
        }
      }, 50)

      engine.setName = function (name: string): void {
        if (self.setName) {
          self.setName(name)
        }
      }

      this.onHostDisconnect = function (): void {
        if (!kicked) {
          if (this.worldInitialized) {
            if (pauseMenu.isOpen) {
              pauseMenu.close()
            }
            if (chatLog?.isOpen) {
              chatLog.close()
            }
            if (buildMenu.isOpen) {
              buildMenu.close()
            }
          }
          if (connectionOverlay) {
            connectionOverlay.show(3)
          }
          disconnected = true
        }
      }
      this.onHostFull = function (): void {
        if (connectionOverlay) {
          connectionOverlay.show(2)
        }
      }
      this.onKicked = function (): void {
        kicked = true
        if (connectionOverlay) {
          connectionOverlay.show(5)
        }
      }
      this.addPlayer = function (
        x: number,
        y: number,
        z: number,
        name: string,
        id: number,
      ): RemotePlayer {
        return createRemotePlayer(engine, x, y, z, name, id)
      }
      this.getPlayerPosition = function (): number[] {
        return engine.entities.getPosition(engine.playerEntity)
      }
      this.getPlayerRotation = function (): Vec3Like {
        return engine.rendering._rotationHolder.rotation
      }
      this.setBlock = function (
        this: Game,
        blockId: number,
        second: number | number[],
        y?: number,
        z?: number,
      ): void {
        const position = Array.isArray(second) ? second : [second, y!, z!]
        this.setBlockTilesArray(blockId, position)
        engine.setBlock(blockId, position)
        if (this.changedBlockHandler !== undefined && this.changedBlockHandler !== null) {
          this.changedBlockHandler.setBlock(position, blockId)
        }
      }
      this.addBlock = function (
        this: Game,
        blockId: number,
        second: number | number[],
        y?: unknown,
        z?: number,
      ): boolean {
        const position = Array.isArray(second)
          ? second
          : [second, y as number, z as number]
        const localPlayer = Array.isArray(second)
          ? (y as unknown as boolean)
          : false
        this.setBlockTilesArray(blockId, position)
        return (
          !!engine.addBlock(blockId, position, localPlayer) &&
          (this.changedBlockHandler !== undefined &&
            this.changedBlockHandler !== null &&
            this.changedBlockHandler.addBlock(position, blockId),
          blockId !== this.leafID &&
            blockId !== this.glassID &&
            blockId !== this.redflowerID &&
            blockId !== this.yellowflowerID &&
            blockId !== this.bushID &&
            blockId !== this.redmushroomID &&
            blockId !== this.brownmushroomID &&
            this.addBlockCheckLit(position[0], position[1], position[2]),
          true)
        )
      }
      this.handleChangedBlocks = function (this: Game, blocks: Record<string, ChangedBlock>): void {
        for (const key in blocks) {
          const change = blocks[key]
          this.setBlockTilesArray(change.bt, change.p)
          if (this.worldInitialized) {
            if (change.add) {
              this.addBlock(change.bt, change.p)
            } else {
              this.setBlock(change.bt, change.p)
              if (change.bt === 0) {
                this.removeBlockCheckLit(change.p[0], change.p[1], change.p[2])
              }
            }
          }
        }
        if (this.worldGenerated && !this.worldInitialized) {
          initializeWorld()
        }
      }
      this.syncSavedWorld = function (this: Game): void {
        const changes = SaveGame.getInstance().getChangedBlocks()
        for (const key in changes) {
          const change = changes[key]
          this.setBlockTilesArray(change.bt, change.p)
        }
      }
      this.setBlockTilesArray = function (
        blockId: number,
        second: number | number[],
        y?: number,
        z?: number,
      ): void {
        if (tiles) {
          const position = Array.isArray(second) ? second : [second, y!, z!]
          tiles[(position[1] * worldSize + position[2]) * worldSize + position[0]] = blockId
        }
      }
      this.updateChatLog = function (entries: ChatLine[]): void {
        if (chatLog !== undefined) {
          chatLog.update(entries)
        }
      }

      function initializeWorld(): void {
        for (let x = 0; x < worldSize; ++x) {
          for (let y = 0; y < 64; ++y) {
            for (let z = 0; z < worldSize; ++z) {
              const block = tiles![(y * worldSize + z) * worldSize + x]
              let depth = 0
              if (self.lightDepths[x][z] != null) {
                depth = self.lightDepths[x][z]
              }
              if (
                block !== 0 &&
                block !== self.redflowerID &&
                block !== self.yellowflowerID &&
                block !== self.bushID &&
                block !== self.redmushroomID &&
                block !== self.brownmushroomID &&
                block !== self.glassID &&
                block !== self.leafID &&
                block !== self.emptySpongeID &&
                y >= depth
              ) {
                depth = y
              }
              self.lightDepths[x][z] = depth
            }
          }
        }
        engine.world.on('worldDataNeeded', provideChunkData)
        engine.setPaused(false)
        chatLog = createChat(engine)
        engine.version = createVersionOverlay()
        engine.version.showFps = engine.settings.fps
        engine.entities.setPhysicsInterpolation(engine.playerEntity, false)
        setTimeout(spawnPlayer, 100)
        self.worldInitialized = true
        if (engine.hostInfo.gameFull) {
          if (pauseMenu.isOpen) {
            pauseMenu.close(true)
          }
          connectionOverlay.show(2)
        }
        if (searchParams.get('host') != null) {
          if (pauseMenu.isOpen) {
            pauseMenu.close(true)
          }
          if (self.noWebrtcJoin) {
            connectionOverlay.show(6)
          } else {
            connectionOverlay.show(0)
          }
        } else if (searchParams.get('join') != null) {
          if (pauseMenu.isOpen) {
            pauseMenu.close(true)
          }
          connectionOverlay.show(1)
        }
      }

      function provideChunkData(chunkKey: string, chunk: Chunk): void {
        const parts = chunkKey.split('|')
        const chunkX = parseInt(parts[0], 10)
        const chunkY = parseInt(parts[1], 10)
        const chunkZ = parseInt(parts[2], 10)
        const xOffset = chunkX * chunkSize
        const yOffset = chunkY * chunkSize
        const zOffset = chunkZ * chunkSize
        let outside = false
        if (chunkX < 0 || chunkY < 0 || chunkZ < 0) {
          outside = true
        }
        if (
          chunkX >= worldSize / chunkSize ||
          chunkY >= 64 / chunkSize ||
          chunkZ >= worldSize / chunkSize
        ) {
          outside = true
        }
        if (outside) {
          let block = self.bedrockID
          for (let px = 0; px < chunk.shape[0]; ++px) {
            for (let py = 0; py < chunk.shape[1]; ++py) {
              for (let pz = 0; pz < chunk.shape[2]; ++pz) {
                block = 0
                const worldY = py - 1 + yOffset
                if (worldY <= waterLevel) {
                  block = self.waterID
                }
                if (worldY <= waterLevel - 2) {
                  block = self.bedrockID
                }
                chunk.set(px, py, pz, block)
              }
            }
          }
          engine.world.setChunkData(chunkKey, chunk)
        } else {
          let block = self.bedrockID
          for (let px = 0; px < chunk.shape[0]; ++px) {
            for (let py = 0; py < chunk.shape[1]; ++py) {
              for (let pz = 0; pz < chunk.shape[2]; ++pz) {
                const worldX = px - 1 + xOffset
                const worldZ = pz - 1 + zOffset
                const worldY = py - 1 + yOffset
                block = tiles![(worldY * worldSize + worldZ) * worldSize + worldX]
                if (block == null || worldY === 0) {
                  block = self.bedrockID
                }
                if (
                  worldX < 0 ||
                  worldZ < 0 ||
                  px + xOffset >= worldSize ||
                  pz + zOffset >= worldSize
                ) {
                  block = 0
                  if (worldY <= waterLevel) {
                    block = self.waterID
                  }
                  if (worldY <= waterLevel - 2) {
                    block = self.bedrockID
                  }
                }
                chunk.set(px, py, pz, block)
              }
            }
          }
          engine.world.setChunkData(chunkKey, chunk)
        }
      }

    } else {
      console.log('seed must be an integer.')
    }
  }

  handleFireEvent(event: FireEvent): boolean | undefined {
    const targetedBlockId = event.targetedBlockBlockID
    const targetedPosition = event.targetedBlockPosition
    const adjacentPosition = event.targetedBlockAdjacentPosition
    const addMode = event.addMode
    const chosenBlock = event.chosenBlock
    const localPlayer = event.localPlayer

    if (typeof noa === 'undefined') {
      if (addMode) {
        this.setBlockTilesArray(this.blockArray[chosenBlock], adjacentPosition)
      } else {
        this.setBlockTilesArray(0, targetedPosition)
      }
      return false
    }
    if (addMode) {
      if (adjacentPosition[1] >= noa.worldHeight) {
        return false
      }
      const previousBlock = noa.world.getBlockID(
        adjacentPosition[0],
        adjacentPosition[1],
        adjacentPosition[2],
      )
      if (!this.addBlock(this.blockArray[chosenBlock], adjacentPosition, localPlayer)) {
        return false
      }
      const blockId = this.blockArray[chosenBlock]
      if (blockId === this.dirtID) {
        this.flagToGrowGrass(adjacentPosition[0], adjacentPosition[1], adjacentPosition[2])
      }
      this.checkDownForGrass(adjacentPosition[0], adjacentPosition[1], adjacentPosition[2])
      const below = noa.world.getBlockID(
        adjacentPosition[0],
        adjacentPosition[1] - 1,
        adjacentPosition[2],
      )
      if (
        (below === this.waterID || below === this.waterHackID) &&
        previousBlock === 0
      ) {
        this.checkWaterBelowAdd(
          adjacentPosition[0],
          adjacentPosition[1] - 1,
          adjacentPosition[2],
        )
      }
      if (blockId === this.sandID || blockId === this.gravelID) {
        this.checkDownSandGravel(
          adjacentPosition[0],
          adjacentPosition[1],
          adjacentPosition[2],
          blockId,
        )
      }
      if (blockId === this.spongeID) {
        this.checkAddSponge(adjacentPosition[0], adjacentPosition[1], adjacentPosition[2])
      }
      if (
        blockId === this.redflowerID ||
        blockId === this.yellowflowerID ||
        blockId === this.bushID ||
        blockId === this.redmushroomID ||
        blockId === this.brownmushroomID
      ) {
        if (below !== this.dirtID && below !== this.grassID) {
          this.checkBelowFoilage(adjacentPosition[0], adjacentPosition[1], adjacentPosition[2])
        }
        this.checkAboveFoilage(adjacentPosition[0], adjacentPosition[1], adjacentPosition[2])
      }
      return true
    }
    if (targetedBlockId !== this.bedrockID) {
      const textureIndex = noa.registry.getBlockFaceMaterialAccessor()(targetedBlockId, 0)
      const texture = noa.registry._textures[textureIndex]
      this.setBlock(0, targetedPosition)
      const blockPosition = targetedPosition
      const brightness = this.removeBlockCheckLit(
        blockPosition[0],
        blockPosition[1],
        blockPosition[2],
      )
      const distancePoint = new BabylonLib.Vector3(
        blockPosition[0],
        blockPosition[1],
        blockPosition[2],
      )
      const distance = BabylonLib.Vector3.Distance(
        noa.rendering._cameraHolder.position,
        distancePoint,
      )
      if (texture != null && distance < 15) {
        this.addParticles('debris', texture, brightness).mesh.position.copyFromFloats(
          blockPosition[0] + 0.5,
          blockPosition[1] + 0.5,
          blockPosition[2] + 0.5,
        )
      }
      this.checkDownForDirt(targetedPosition[0], targetedPosition[1], targetedPosition[2])
      if (targetedBlockId === this.spongeID) {
        this.checkRemoveSponge(targetedPosition[0], targetedPosition[1], targetedPosition[2])
      }
      const above = noa.world.getBlockID(
        blockPosition[0],
        blockPosition[1] + 1,
        blockPosition[2],
      )
      if (
        (targetedBlockId === this.dirtID || targetedBlockId === this.grassID) &&
        (above === this.redflowerID ||
          above === this.yellowflowerID ||
          above === this.bushID ||
          above === this.redmushroomID ||
          above === this.brownmushroomID)
      ) {
        this.checkBelowFoilage(targetedPosition[0], targetedPosition[1] + 1, targetedPosition[2])
      }
      if (above === this.sandID || above === this.gravelID) {
        this.checkDownSandGravel(
          targetedPosition[0],
          targetedPosition[1] + 1,
          targetedPosition[2],
          above,
        )
      }
      const sound = this.soundArray[targetedBlockId]
      if (sound != null && distance < 15) {
        const volume = 1 - distance / 25
        this.soundPlayer.play(sound.id, sound.volume * volume, sound.pitch)
      }
      const belowAfter = noa.world.getBlockID(
        blockPosition[0],
        blockPosition[1] - 1,
        blockPosition[2],
      )
      const waterBelow = belowAfter === this.waterID || belowAfter === this.waterHackID
      this.checkNeighbours(targetedPosition[0], targetedPosition[1], targetedPosition[2], waterBelow)
      return true
    }
  }

  setChangedBlockHandler(handler: ChangedBlockHandler): void {
    this.changedBlockHandler = handler
  }

  setPlayer(player: ChatPlayer): void {
    this.player = player
  }

  setHostInfo(info: HostInfo): void {
    this.hostInfo = info
    if (this.hostInfo.gameFull || this.hostInfo.noSuchGame) {
      const overlay = createConnectionOverlay({})
      if (this.hostInfo.noSuchGame) {
        overlay.show(4)
        document.body.style.overflow = 'hidden'
      } else {
        overlay.show(2)
      }
      window.addEventListener('resize', function (): void {
        overlay.resize()
      })
    }
  }

  getPlayerNames(): string[] {
    return this.network.getSpawnedPlayerNames()
  }

  kickPlayer(name: string): string {
    return this.network.kickPlayer(name)
  }

  teleportToPlayer(name: string): string {
    for (const key in this.network.state.players) {
      if (this.network.state.players[key].state.name === name) {
        const position = this.network.state.players[key].state.position
        noa.entities.setPhysicsInterpolation(noa.playerEntity, false)
        noa.entities.setPosition(noa.playerEntity, position.x, position.y, position.z)
        setTimeout(function () {
          noa.entities.setPhysicsInterpolation(noa.playerEntity, true)
        }, 100)
        return 'Teleporting to ' + name + ' ' + JSON.stringify(position)
      }
    }
    return 'No such player'
  }

  setSpawn(): string {
    return this.network.setSpawnToCurrentPosition()
  }

  teleportTo(name: string): string {
    const position = this.network.getPositionFor(name)
    if (position === null) {
      return name + ': no such player'
    }
    this.setPlayerPosition([position.x, position.y, position.z])
    return 'teleported to ' + name
  }
}

export { Game as a }
