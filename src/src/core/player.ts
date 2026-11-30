import * as game from './game.ts'

interface Position {
  x: number
  y: number
  z: number
}

interface PlayerState {
  name: string
  position: Position
  rotation: Position
  walking: boolean
  spawned: boolean
}

interface PlayerOptions {
  isClient: boolean
  isSelf?: boolean
  network?: PlayerNetwork | null
  name: string
  peer: unknown
}

interface PlayerNetwork {
  sendJoined(name: string): void
  sendMessage(message: string): void
  emitFireEvent(event: unknown): void
}

interface NoaPlayer {
  remove(): void
  setPosition(x: number, y: number, z: number): void
  setRotation(x: number, y: number, z: number): void
  walking: boolean
}

type PositionCallback = (state: PlayerState) => void

class Player {
  declare static id: number

  declare isClient: boolean
  declare isSelf: boolean
  declare network: PlayerNetwork | null
  declare state: PlayerState
  declare positionCallback: PositionCallback | null
  declare id: number
  declare noaPlayer?: NoaPlayer
  declare peer: unknown

  constructor(options: PlayerOptions, positionCallback?: PositionCallback) {
    if (typeof Player.id === 'undefined') {
      Player.id = 10000
    }

    this.isClient = options.isClient
    this.isSelf = options.isSelf !== undefined && options.isSelf
    this.network = options.network !== undefined ? options.network : null
    this.initializeState(options)
    this.positionCallback = typeof positionCallback === 'function' ? positionCallback : null
    this.id = Player.id += 1

    if (this.isClient === true) {
      this.sendJoined()
    }
  }

  initializeState(options: PlayerOptions): void {
    this.state = {
      name: options.name,
      position: {
        x: 0,
        y: 0,
        z: 0
      },
      rotation: {
        x: 0,
        y: 0,
        z: 0
      },
      walking: false,
      spawned: false
    }

    this.peer = options.peer
  }

  setPosition(position: Position, rotation: Position, spawned: boolean): void {
    this.state.walking = position.x !== this.state.position.x || position.z !== this.state.position.z
    this.state.position = position
    this.state.rotation = rotation
    this.state.spawned = spawned

    if (this.positionCallback) {
      this.positionCallback(this.state)
    }
  }

  setState(state: PlayerState): void {
    const nameChanged = this.state.name !== state.name

    this.state.position = state.position
    this.state.rotation = state.rotation
    this.state.walking = state.walking
    this.state.spawned = state.spawned
    this.state.name = state.name

    if ((this.noaPlayer === undefined || nameChanged) && this.state.spawned) {
      if (this.noaPlayer !== undefined) {
        this.noaPlayer.remove()
      }

      this.noaPlayer = game.a.getInstance().addPlayer(0, 0, 0, this.state.name, this.id)
    }

    if (this.noaPlayer !== undefined) {
      this.noaPlayer.setPosition(state.position.x, state.position.y, state.position.z)
      this.noaPlayer.setRotation(0, state.rotation.y, 0)
      this.noaPlayer.walking = state.walking
    }
  }

  sendJoined(): void {
    if (this.network != null) {
      this.network.sendJoined(this.state.name)
    }
  }

  sendMessage(message: string): void {
    if (this.network != null) {
      this.network.sendMessage(message)
    }
  }

  emitFireEvent(event: unknown): void {
    if (this.network != null) {
      this.network.emitFireEvent(event)
    }
  }
}

export { Player as a }
