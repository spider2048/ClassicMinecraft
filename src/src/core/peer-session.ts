// Native Promise replaces the recovered es6-promise alias.
// @ts-expect-error simple-peer 8.1.0 ships no declarations
import SimplePeer from 'simple-peer'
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

interface PeerLike {
  connected?: boolean
  send(data: string): void
  signal(signal: unknown): void
  on(event: string, listener: (...args: unknown[]) => void): void
  destroy(): void
}

interface NoaPlayerLike {
  remove(): void
}

interface PlayerLike {
  state: PlayerState
  peer: PeerLike
  noaPlayer?: NoaPlayerLike
  setState(state: PlayerState): void
}

interface PlayerArrayEntry {
  name: string
  peer: PeerLike
  state: PlayerState
}

interface ChatLine {
  message: string
  timestamp: number
  type: string
  from: string
}

interface BlockChange {
  add: boolean
  p: number[]
  bt: number
}

interface ChangedBlockHandler {
  setBlock(position: number[], blockTypeId: number): void
  addBlock(position: number[], blockTypeId: number): void
}

interface GameLike {
  setBlock(blockTypeId: number, position: number[]): void
  handleFireEvent(event: unknown): void
  updateChatLog(lines: ChatLine[]): void
}

interface SessionOptions {
  name: string
  seed: number
  game: GameLike
}

interface SessionState {
  name: string
  players: Record<string, PlayerLike>
  code: string | null
  gameStarted: boolean
  game: GameLike
  seed: number
  chatLog: ChatLine[]
  spawnPoint: Vec3 | null
}

interface IncomingData {
  type: string
  data?: {
    state?: PlayerState
    blockTypeId?: number
    position?: number[]
    [key: string]: unknown
  }
  message?: ChatLine
  from?: number
  [key: string]: unknown
}

interface SignalingMessage {
  from: string
  payload: {
    signal?: unknown
    [key: string]: unknown
  }
}

interface PlayerNetworkBridge {
  sendJoined(name: string): void
  sendMessage(message: string): void
  emitFireEvent(event: unknown): void
}

interface PropertyDescriptorLike {
  key: PropertyKey
  value: unknown
  enumerable?: boolean
  configurable?: boolean
  writable?: boolean
}

type PeerConstructor = new (options: { initiator: boolean }) => PeerLike

const Peer = SimplePeer as PeerConstructor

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
    keys.forEach((key) => {
      _createProperty(target, key, source[key])
    })
  }
  return target
}

export class PeerSession {
  declare maxChangesPerSync: number
  declare maxPlayers: number
  declare lastUpdate: number
  declare changedBlocks: BlockChange[]
  declare changedBlockHandler: ChangedBlockHandler
  declare state: SessionState
  declare hostPlayer: PlayerLike
  declare gameCode: string

  constructor(options: SessionOptions) {
    const self = this
    if (!(this instanceof PeerSession)) {
      throw new TypeError('Cannot call a class as a function')
    }
    this.maxChangesPerSync = 1000
    this.initializeState(options)
    this.maxPlayers = 10
    this.lastUpdate = 0
    this.changedBlocks = []
    const owner = this
    this.changedBlockHandler = {
      setBlock(position: number[], blockTypeId: number): void {
        const change: BlockChange = {
          add: false,
          p: position.slice(),
          bt: blockTypeId,
        }
        SaveGame.getInstance().addBlockChange(change)
        owner.changedBlocks.push(change)
      },
      addBlock(position: number[], blockTypeId: number): void {
        const change: BlockChange = {
          add: true,
          p: position.slice(),
          bt: blockTypeId,
        }
        SaveGame.getInstance().addBlockChange(change)
        owner.changedBlocks.push(change)
      },
    }
    setInterval(() => self.update(), 50)
  }

  update(): void {
    new Date()
    this.lastUpdate
    this.broadcastPlayers()
  }

  initializeState(options: SessionOptions): void {
    const players: Record<string, PlayerLike> = {}
    const player = new Player({
      name: options.name,
      network: this as unknown as PlayerNetworkBridge,
      isClient: false,
      peer: { send() {} } as unknown as PeerLike,
    }) as unknown as PlayerLike
    players[options.name] = player
    this.state = {
      name: options.name,
      players,
      code: null,
      gameStarted: false,
      game: options.game,
      seed: options.seed,
      chatLog: [],
      spawnPoint: null,
    }
    this.hostPlayer = player
  }

  setName(name: string): void {
    this.getPlayer().state.name = name
    this.state.name = name
  }

  getPlayer(): PlayerLike {
    return this.hostPlayer
  }

  copyPlayers(): Record<string, PlayerLike> {
    return Object.assign({}, this.state.players)
  }

  playersToArray(): PlayerArrayEntry[] {
    const players: PlayerArrayEntry[] = []
    for (const key in this.state.players) {
      players.push({
        name: key,
        peer: this.state.players[key].peer,
        state: this.state.players[key].state,
      })
    }
    return players
  }

  getSpawnedPlayerNames(): string[] {
    const names: string[] = []
    for (const key in this.state.players) {
      if (this.state.players[key].state.spawned) {
        names.push(this.state.players[key].state.name)
      }
    }
    return names
  }

  kickPlayer(name: string): string {
    if (this.state.name === name) {
      return 'No kicking yourself'
    }
    for (const key in this.state.players) {
      if (this.state.players[key].state.name === name) {
        const message: ChatLine = {
          message: 'kicking ' + name,
          timestamp: +new Date(),
          type: 'message',
          from: this.state.name,
        }
        this.handleMessage(message)
        this.broadcastPlayer(key, {
          type: 'kicked',
        })
        this.state.players[key].peer.destroy()
        return 'Kicking ' + name
      }
    }
    return 'No such player'
  }

  setSpawnToCurrentPosition(): string {
    this.state.spawnPoint = this.hostPlayer.state.position
    return 'Spawn point set to ' + JSON.stringify(this.hostPlayer.state.position)
  }

  getPositionFor(name: string): Vec3 | null {
    for (const key in this.state.players) {
      if (this.state.players[key].state.name === name) {
        return this.state.players[key].state.position
      }
    }
    return null
  }

  handleData(playerKey: string, message: IncomingData): void {
    switch (message.type) {
      case 'connected':
        this.handleConnected(playerKey)
        break
      case 'playerState':
        this.handlePlayerState(playerKey, (message.data as { state: PlayerState }).state)
        break
      case 'setBlockTypeAt':
        this.state.game.setBlock(
          (message.data as { blockTypeId: number }).blockTypeId,
          (message.data as { position: number[] }).position,
        )
        break
      case 'fireEvent':
        this.state.game.handleFireEvent(message.data)
        this.broadcastToOthers(playerKey, {
          type: 'fireEvent',
          data: message.data,
        })
        break
      case 'message':
        this.handleMessage(message.message as ChatLine)
        break
      case 'requestChanges':
        const changes = this.changedBlocks.slice(
          message.from as number,
          (message.from as number) + this.maxChangesPerSync,
        )
        if (changes.length) {
          this.broadcastPlayer(playerKey, {
            type: 'changedBlocks',
            blocks: changes,
            from: message.from,
          })
        }
        break
      default:
        throw (Error as unknown as (message?: string, ...args: unknown[]) => Error)(
          'Unkown data type ',
          message.type,
        )
    }
  }

  broadcastPlayer(playerKey: string, message: unknown): void {
    const peer = this.state.players[playerKey].peer
    if (peer.connected) {
      peer.send(JSON.stringify(message))
    }
  }

  broadcast(message: unknown): void {
    for (const key in this.state.players) {
      this.broadcastPlayer(key, message)
    }
  }

  broadcastToOthers(excluded: string, message: unknown): void {
    for (const key in this.state.players) {
      if (excluded !== key) {
        this.broadcastPlayer(key, message)
      }
    }
  }

  broadcastPlayers(): void {
    this.broadcast({
      type: 'players',
      players: this.playersToArray().map((player) => ({
        name: player.state.name,
        id: player.name,
        state: player.state,
      })),
    })
  }

  handleConnected(_playerKey: string): void {
    this.broadcastPlayers()
  }

  getOpenGame(code: string | null | undefined): Promise<string> {
    const self = this
    return new Promise<string>((resolve) => {
      Network.getGame(code).then((game) => {
        self.gameCode = game!.code
        console.log('got code ' + self.gameCode)
        resolve(self.gameCode)
      })
    })
  }

  initNewGame(code: string | null | undefined): Promise<string> {
    const self = this
    return new Promise<string>((resolve) => {
      self.getOpenGame(code).then((gameCode) => {
        self.setState({
          code: gameCode,
        })
        resolve(gameCode)
        Network.createSignalingChannel(gameCode, 'host').then(() => {
          Network.listenForData(gameCode, (message) => {
            if (message.payload.signal !== undefined) {
              self.handlePlayerSignaling(message, gameCode)
            }
          })
        })
      })
    })
  }

  handlePlayerSignaling(message: SignalingMessage, code: string): void {
    const self = this
    const playerKey = message.from.split('/')[1]
    if (this.state.players[playerKey] === undefined) {
      const peer = new Peer({ initiator: false })
      peer.signal(message.payload.signal)
      peer.on('signal', (signal) => {
        Network.sendSignalingTo(code, playerKey, 'host', signal)
      })
      const players = this.copyPlayers()
      players[playerKey] = new Player({
        name: playerKey,
        peer,
      } as ConstructorParameters<typeof Player>[0]) as unknown as PlayerLike
      this.setState(
        {
          players,
        },
        () => {
          self.broadcastPlayers()
        },
      )
      peer.on('connect', () => {
        const playerCount = self.playersToArray().length
        const gameFull = playerCount > self.maxPlayers
        self.sendWelcomeInfo(peer, gameFull, playerCount)
        if (gameFull) {
          cleanup(false)
        }
      })
      peer.on('data', (data) => {
        self.handleData(playerKey, JSON.parse(data as string) as IncomingData)
      })
      const owner = this
      function cleanup(sendLeft: boolean): void {
        const players = Object.assign({}, owner.state.players)
        if (players[playerKey] !== undefined) {
          if (players[playerKey].noaPlayer !== undefined) {
            players[playerKey].noaPlayer!.remove()
          }
          if (sendLeft && players[playerKey].state.spawned) {
            owner.sendLeftMessage(players[playerKey].state.name)
          }
          delete players[playerKey]
          owner.setState({
            players,
          })
          peer.destroy()
        }
      }
      peer.on('close', () => {
        cleanup(true)
      })
      peer.on('error', (error) => {
        ;(error as { code?: unknown }).code
      })
    }
  }

  sendWelcomeInfo(peer: PeerLike, gameFull: boolean, playerCount: number): void {
    peer.send(
      JSON.stringify({
        type: 'welcomeInfo',
        hostName: this.hostPlayer.state.name,
        gameFull,
        playerCount,
        maxPlayers: this.maxPlayers,
        worldSeed: this.state.seed,
        worldSize: SaveGame.getInstance().getWorldSize(),
        spawnPoint: this.state.spawnPoint,
        numberOfChangedBlocks: this.changedBlocks.length,
      }),
    )
  }

  setState(patch: Partial<SessionState>, callback?: () => void): void {
    this.state = objectSpread({}, this.state, patch) as unknown as SessionState
    if (callback && typeof callback === 'function') {
      callback()
    }
  }

  handlePlayerState(playerKey: string, state: PlayerState): void {
    this.state.players[playerKey].setState(state)
  }

  emitFireEvent(event: unknown): void {
    this.broadcast({
      type: 'fireEvent',
      data: event,
    })
  }

  sendJoinedMessage(name: string): void {
    const message: ChatLine = {
      message: '',
      timestamp: +new Date(),
      type: 'joined',
      from: name,
    }
    this.handleMessage(message)
  }

  sendLeftMessage(name: string): void {
    const message: ChatLine = {
      message: '',
      timestamp: +new Date(),
      type: 'left',
      from: name,
    }
    this.handleMessage(message)
  }

  sendMessage(message: string): void {
    const line: ChatLine = {
      message,
      timestamp: +new Date(),
      type: 'message',
      from: this.state.name,
    }
    this.handleMessage(line)
  }

  handleMessage(line: ChatLine): void {
    this.state.chatLog.push(line)
    this.state.game.updateChatLog(this.state.chatLog.slice(-20))
    this.broadcastToOthers(this.state.name, {
      type: 'chatLog',
      chatLog: this.state.chatLog.slice(-20),
    })
  }

  setChangedBlocks(blocks: BlockChange[]): void {
    this.changedBlocks = blocks.splice(0)
  }
}

// Mirror Babel's _defineProperties so prototype methods keep writable: true.
_defineProperties(
  PeerSession.prototype,
  Object.getOwnPropertyNames(PeerSession.prototype)
    .filter((key) => key !== 'constructor')
    .map((key) => ({
      key,
      value: (PeerSession.prototype as unknown as Record<string, unknown>)[key],
    })),
)

export { PeerSession as a }
