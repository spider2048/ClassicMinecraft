// @ts-expect-error simple-peer 8.1.0 ships no declarations
import SimplePeer from 'simple-peer'
// @ts-expect-error crypto-browserify 3.12.0 ships no declarations
import cryptoBrowserify from 'crypto-browserify'
import { a as Player } from './player.ts'
import { Network } from './network.ts'
import SaveGame from './save-game.ts'

interface Vec3 {
  x: number
  y: number
  z: number
}

interface PlayerState {
  name: string
  position: Vec3
  rotation: Vec3
  walking: boolean
  spawned: boolean
}

interface PlayerLike {
  state: PlayerState
  noaPlayer?: { remove(): void }
  setState(state: PlayerState): void
}

interface PlayerArrayEntry {
  name: string
  state: PlayerState
}

interface BlockChange {
  p: number[]
  add?: boolean
  bt: number
}

interface ChatLine {
  message: string
  timestamp: number
  type: string
  from: string
}

interface WelcomeInfo {
  hostName: string
  gameFull: boolean
  playerCount: number
  maxPlayers: number
  worldSeed: number
  worldSize: number
  spawnPoint?: Vec3 | null
  noSuchGame?: boolean
  numberOfChangedBlocks: number
}

interface GameLike {
  playerSpawned: boolean
  worldGenerated: boolean
  onHostDisconnect?: () => void
  onKicked: () => void
  handleChangedBlocks(blocks: unknown): void
  handleFireEvent(event: unknown): unknown
  updateChatLog(lines: ChatLine[]): void
  setHostInfo(info: WelcomeInfo): void
}

interface HostLobbyOptions {
  code: string | null | undefined
  name: string
  game: GameLike
}

interface HostLobbyState {
  code: string | null | undefined
  name: string
  connected: boolean
  connecting: boolean
  gameStarted: boolean
  error: string
  host: unknown | null
  players: Record<string, PlayerLike>
  game: GameLike
  changedBlocks: BlockChange[]
  enqueuedChangedBlocks: BlockChange[]
  chatLog: ChatLine[]
}

interface PeerLike {
  connected?: boolean
  send(data: string): void
  signal(signal: unknown): void
  on(event: string, listener: (...args: any[]) => void): void
  destroy(): void
}

interface PeerOptions {
  initiator: boolean
  trickle: boolean
  reconnectTimer: number
  config: { iceServers: unknown[] }
}

interface IncomingData {
  type: string
  players?: PlayerArrayEntry[]
  blocks?: BlockChange[]
  from?: number
  data?: unknown
  chatLog?: ChatLine[]
  hostName?: string
  gameFull?: boolean
  playerCount?: number
  maxPlayers?: number
  worldSeed?: number
  worldSize?: number
  spawnPoint?: Vec3 | null
  noSuchGame?: boolean
  numberOfChangedBlocks?: number
}

interface SignalingMessage {
  payload: { signal?: unknown; [key: string]: unknown }
}

interface PeerError {
  code?: unknown
}

interface RandomBytesLike {
  toString(encoding: string): string
}

interface CryptoLike {
  randomBytes(size: number): RandomBytesLike
}

interface PropertyDescriptorLike {
  key: PropertyKey
  value: unknown
  enumerable?: boolean
  configurable?: boolean
  writable?: boolean
}

type PeerConstructor = new (options: PeerOptions) => PeerLike

const Peer = SimplePeer as PeerConstructor
const crypto = cryptoBrowserify as unknown as CryptoLike

function _createProperty<T extends object, K extends PropertyKey, V>(target: T, key: K, value: V): T {
  if (key in target) {
    Object.defineProperty(target, key, {
      value,
      enumerable: true,
      configurable: true,
      writable: true,
    })
  } else {
    ;(target as unknown as Record<PropertyKey, unknown>)[key] = value
  }
  return target
}

function _arrayWithoutHoles<T>(value: Iterable<T> | ArrayLike<T>): T[] | undefined {
  if (Array.isArray(value)) {
    const copy: T[] = new Array(value.length)
    for (let i = 0; i < value.length; i++) {
      copy[i] = value[i]
    }
    return copy
  }
  return undefined
}

function _iterableToArray<T>(value: Iterable<T> | ArrayLike<T>): T[] | undefined {
  if (Symbol.iterator in Object(value) || Object.prototype.toString.call(value) === '[object Arguments]') {
    return Array.from(value as Iterable<T>)
  }
  return undefined
}

function _nonIterableSpread(): never {
  throw new TypeError('Invalid attempt to spread non-iterable instance')
}

function _toConsumableArray<T>(value: Iterable<T> | ArrayLike<T>): T[] {
  return _arrayWithoutHoles(value) || _iterableToArray(value) || _nonIterableSpread()
}

function _defineProperties(target: object, descriptors: PropertyDescriptorLike[]): void {
  for (let i = 0; i < descriptors.length; i++) {
    const descriptor = descriptors[i]
    descriptor.enumerable = descriptor.enumerable || false
    descriptor.configurable = true
    if ('value' in descriptor) {
      descriptor.writable = true
    }
    Object.defineProperty(target, descriptor.key, descriptor as PropertyDescriptor)
  }
}

function objectSpread(target: Record<PropertyKey, unknown>, ...sources: unknown[]): Record<PropertyKey, unknown> {
  for (let i = 0; i < sources.length; i++) {
    const source = (sources[i] ?? {}) as Record<PropertyKey, unknown>
    let keys = Object.keys(source) as PropertyKey[]
    if (typeof Object.getOwnPropertySymbols === 'function') {
      keys = keys.concat(
        Object.getOwnPropertySymbols(source).filter(
          (symbol) => Object.getOwnPropertyDescriptor(source, symbol)!.enumerable,
        ),
      )
    }
    keys.forEach(function (key: PropertyKey) {
      _createProperty(target, key, source[key])
    })
  }
  return target
}

function createRandomId(length: number, buffer?: RandomBytesLike): string {
  let value = buffer
  if (value === undefined) {
    const size = Math.log(Math.pow(64, length)) / Math.log(2) / 8
    value = crypto.randomBytes(size)
  }
  return value.toString('base64').replace(/\//g, '_').replace(/\+/g, '-').replace(/=/g, '').substr(0, length || undefined)
}

export class HostLobby {
  declare state: HostLobbyState
  declare welcomeInfoResolve: ((info: WelcomeInfo) => void) | null
  declare peer: PeerLike | null

  constructor(options: HostLobbyOptions) {
    if (!(this instanceof HostLobby)) {
      throw new TypeError('Cannot call a class as a function')
    }
    this.initializeState(options)
    this.welcomeInfoResolve = null
    this.peer = null
  }

  initializeState(options: HostLobbyOptions): void {
    this.state = {
      code: options.code,
      name: options.name,
      connected: false,
      connecting: false,
      gameStarted: false,
      error: '',
      host: null,
      players: {},
      game: options.game,
      changedBlocks: [],
      enqueuedChangedBlocks: [],
      chatLog: [],
    }
  }

  handleData(message: IncomingData): void {
    switch (message.type) {
      case 'startGame':
        this.setState({
          gameStarted: true,
        })
        break
      case 'players':
        this.handlePlayers(message.players as PlayerArrayEntry[])
        break
      case 'changedBlocks':
        this.handleChangedBlocks(message)
        break
      case 'fireEvent':
        this.state.game.handleFireEvent(message.data)
        break
      case 'chatLog':
        this.handleChatLog(message.chatLog as ChatLine[])
        break
      case 'welcomeInfo':
        this.handleWelcomeInfo(message as WelcomeInfo)
        break
      case 'kicked':
        this.handleOnKicked()
        break
      default:
        throw Error('Unknown input type ' + message.type)
    }
  }

  handleChangedBlocks(message: IncomingData): void {
    const blocks = message.blocks as BlockChange[]
    const from = message.from as number
    if (blocks.length || !this.state.game.playerSpawned) {
      if (this.state.game.worldGenerated) {
        if (this.state.enqueuedChangedBlocks.length) {
          this.state.changedBlocks = this.state.enqueuedChangedBlocks.splice(0)
          this.state.game.handleChangedBlocks(this.state.changedBlocks)
          for (let t = 0; t < this.state.changedBlocks.length; t++) {
            SaveGame.getInstance().addBlockChange(this.state.changedBlocks[t])
          }
        }
        for (let i = 0; i < blocks.length; i++) {
          if (this.state.changedBlocks[from + i] === undefined) {
            this.state.changedBlocks[from + i] = blocks[i]
            SaveGame.getInstance().addBlockChange(blocks[i])
          }
        }
        this.state.game.handleChangedBlocks(blocks)
      } else {
        this.state.enqueuedChangedBlocks = _toConsumableArray(this.state.enqueuedChangedBlocks).concat(
          _toConsumableArray(blocks),
        )
      }
    }
  }

  broadcast(message: unknown): void {
    if (this.peer!.connected) {
      this.peer!.send(JSON.stringify(message))
    }
  }

  joinGame(): Promise<string> {
    const self = this
    return new Promise<string>(function (resolve) {
      self.setState({
        error: '',
        connecting: true,
      })
      const state = self.state
      const code = state.code
      ;(state as unknown as { database?: unknown }).database
      Network.getGame(code).then(function (game) {
        if (game == null) {
          self.handleNoSuchGame(resolve, code as string)
        } else {
          self.handleJoinExistingGame(code as string, resolve)
        }
      })
    })
  }

  handleJoinExistingGame(code: string, resolve: (code: string) => void): void {
    const self = this
    Network.getICECandidates(code).then(function (iceServers) {
      const id = createRandomId(8)
      Network.joinSignalingChannel(code, id).then(function () {
        const peer = new Peer({
          initiator: true,
          trickle: false,
          reconnectTimer: 3000,
          config: {
            iceServers,
          },
        })
        self.peer = peer
        peer.on('signal', function (signal: unknown) {
          Network.sendSignalingTo(code, 'host', id, signal).then(function () {})
        })
        Network.listenForData(code, function (message: SignalingMessage) {
          if (message.payload.signal !== undefined) {
            peer.signal(message.payload.signal)
          }
        })
        peer.on('data', function (data: unknown) {
          self.handleData(JSON.parse(data as string) as IncomingData)
        })
        self.handleConnectionEstablished(peer, resolve, code)
        self.pollWorldChanges()
        self.handleHostDisconnected(peer, code)
        peer.on('error', function (this: unknown, error: PeerError) {
          if (error.code === 'ERR_ICE_CONNECTION_FAILURE') {
            console.log('Host disconnected!')
            console.log(error)
            console.log(this)
          }
        })
      })
    })
  }

  handleHostDisconnected(peer: PeerLike, _code: string): void {
    const self = this
    peer.on('close', function () {
      self.setState({
        gameStarted: false,
        connected: false,
        error: 'Disconnected from host',
        code: '',
      })
      self.removeOtherPlayers()
    })
  }

  handleConnectionEstablished(peer: PeerLike, resolve: (code: string) => void, code: string): void {
    const self = this
    peer.on('connect', function () {
      setTimeout(function () {
        self.broadcast({
          type: 'connected',
        })
        self.setState({
          connected: true,
          connecting: false,
        })
      }, 1000)
      resolve(code)
    })
  }

  pollWorldChanges(): void {
    const self = this
    setInterval(function () {
      const from = self.state.changedBlocks.length ? self.state.changedBlocks.length : self.state.enqueuedChangedBlocks.length
      self.broadcast({
        type: 'requestChanges',
        from,
      })
    }, 1000)
  }

  handleNoSuchGame(resolve: (code: string) => void, code: string): void {
    this.handleWelcomeInfo({
      hostName: 'no host',
      gameFull: true,
      playerCount: 0,
      maxPlayers: 0,
      worldSeed: 0,
      noSuchGame: true,
      worldSize: 128,
      numberOfChangedBlocks: 0,
    })
    resolve(code)
  }

  getWelcomeInfo(): Promise<WelcomeInfo> {
    const self = this
    return new Promise<WelcomeInfo>(function (resolve) {
      self.welcomeInfoResolve = resolve
    })
  }

  getSpawnedPlayerNames(): string[] {
    const names = [this.state.name]
    for (const key in this.state.players) {
      if (this.state.players[key].state.spawned) {
        names.push(this.state.players[key].state.name)
      }
    }
    return names
  }

  setBlockAt(position: number[], blockTypeId: number): void {
    this.broadcast({
      type: 'setBlockTypeAt',
      data: {
        position,
        blockTypeId,
      },
    })
  }

  emitFireEvent(event: unknown): void {
    this.broadcast({
      type: 'fireEvent',
      data: event,
    })
  }

  sendJoined(name: string): void {
    const message: ChatLine = {
      message: '',
      timestamp: +new Date(),
      type: 'joined',
      from: name,
    }
    this.broadcast({
      type: 'message',
      message,
    })
  }

  sendMessage(message: string): void {
    const line: ChatLine = {
      message,
      timestamp: +new Date(),
      type: 'message',
      from: this.state.name,
    }
    this.broadcast({
      type: 'message',
      message: line,
    })
  }

  setState(patch: Partial<HostLobbyState>, callback?: () => void): void {
    if (patch.error == 'Disconnected from host' && this.state.game.onHostDisconnect) {
      this.state.game.onHostDisconnect()
    }
    this.state = objectSpread({}, this.state, patch) as unknown as HostLobbyState
    if (callback && typeof callback === 'function') {
      callback()
    }
  }

  removeOtherPlayers(): void {
    for (const key in this.state.players) {
      if (key !== this.state.name) {
        this.state.players[key].noaPlayer!.remove()
        delete this.state.players[key]
      }
    }
  }

  handlePlayers(players: PlayerArrayEntry[]): void {
    if (this.state.game.playerSpawned) {
      const spawnedNames: string[] = []
      for (const i in players) {
        if (players[i].state.spawned === true) {
          const name = players[i].state.name
          spawnedNames.push(name)
          if (name !== this.state.name && this.state.players[name] === undefined) {
            this.state.players[name] = new Player({
              name,
              isClient: true,
            } as unknown as ConstructorParameters<typeof Player>[0]) as unknown as PlayerLike
          }
          if (name !== this.state.name) {
            this.state.players[name].setState(players[i].state)
          }
        }
      }
      for (const key in this.state.players) {
        if (spawnedNames.indexOf(key) === -1) {
          this.state.players[key].noaPlayer!.remove()
          delete this.state.players[key]
        }
      }
    }
  }

  kickPlayer(_name: string): string {
    return 'Command not allowed'
  }

  setSpawnToCurrentPosition(): string {
    return 'Command not allowed'
  }

  getPositionFor(name: string): Vec3 | null {
    for (const key in this.state.players) {
      if (this.state.players[key].state.name === name) {
        return this.state.players[key].state.position
      }
    }
    return null
  }

  handleChatLog(log: ChatLine[]): void {
    if (this.state.game.playerSpawned) {
      this.state.chatLog = log
      this.state.game.updateChatLog(this.state.chatLog)
    }
  }

  handleOnKicked(): void {
    if (this.state.game.playerSpawned) {
      this.state.game.onKicked()
    }
  }

  handleWelcomeInfo(info: WelcomeInfo): void {
    if (this.welcomeInfoResolve != null) {
      this.welcomeInfoResolve(info)
    }
    this.state.game.setHostInfo({
      hostName: info.hostName,
      gameFull: info.gameFull,
      playerCount: info.playerCount,
      maxPlayers: info.maxPlayers,
      worldSeed: info.worldSeed,
      worldSize: info.worldSize,
      spawnPoint: info.spawnPoint,
      noSuchGame: info.noSuchGame !== undefined && info.noSuchGame,
      numberOfChangedBlocks: info.numberOfChangedBlocks,
    })
    if (info.gameFull) {
      this.peer!.destroy()
    }
  }
}

// Mirror Babel's _defineProperties so prototype methods keep writable: true.
_defineProperties(
  HostLobby.prototype,
  Object.getOwnPropertyNames(HostLobby.prototype)
    .filter((key) => key !== 'constructor')
    .map((key) => ({
      key,
      value: (HostLobby.prototype as unknown as Record<string, unknown>)[key],
    })),
)

export { HostLobby as a }
