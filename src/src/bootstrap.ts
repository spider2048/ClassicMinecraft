import { a as Game } from './core/game.ts'
import { a as HostLobby } from './core/host-lobby.ts'
import { a as PeerSession } from './core/peer-session.ts'
import { a as Player } from './core/player.ts'
import { Network } from './core/network.ts'
import SaveGame from './core/save-game.ts'
import Environment from './core/environment.ts'

type GameInstance = InstanceType<typeof Game>
type HostLobbyGame = ConstructorParameters<typeof HostLobby>[0]['game']
type PeerSessionGame = ConstructorParameters<typeof PeerSession>[0]['game']
type GameChatPlayer = Parameters<GameInstance['setPlayer']>[0]
type GameChangedBlockHandler = Parameters<GameInstance['setChangedBlockHandler']>[0]

class App {
  private setupAsClient(params: URLSearchParams, game: GameInstance): void {
    const code = params.get('join')
    const lobby = new HostLobby({
      code,
      name: undefined as unknown as string,
      game: game as unknown as HostLobbyGame,
    })
    let player: InstanceType<typeof Player> | null = null

    game.setName = (name: string): void => {
      if (player === null) {
        player = new Player(
          {
            name,
            network: lobby,
            isSelf: true,
            isClient: true,
            peer: undefined,
          },
          (state) => {
            lobby.broadcast({
              type: 'playerState',
              data: { state },
            })
          },
        )
        lobby.setState({ name })
        game.setPlayer(player as unknown as GameChatPlayer)
      }
    }

    lobby.joinGame().then(() => {
      SaveGame.getInstance().clearData()
    })

    lobby.getWelcomeInfo().then((info) => {
      SaveGame.getInstance().setWorldSeed(info.worldSeed)
      SaveGame.getInstance().setWorldSize(info.worldSize)
      game.initialize({
        seed: info.worldSeed,
        network: lobby,
      })
      game.client = lobby
    })
  }

  private setupAsSinglePlayer(seed: number, game: GameInstance): void {
    const session = new PeerSession({ name: 'temp', seed, game: game as unknown as PeerSessionGame })

    SaveGame.getInstance().setWorldSeed(seed)
    if (SaveGame.getInstance().gameSaved()) {
      session.setChangedBlocks(SaveGame.getInstance().getChangedBlocks())
    }

    game.initialize({
      seed,
      player: session.getPlayer() as unknown as GameChatPlayer,
      network: session,
      singlePlayer: true,
    })
    game.setChangedBlockHandler(session.changedBlockHandler as unknown as GameChangedBlockHandler)
    game.setName = (name: string): void => {
      session.setName(name)
    }
  }

  private setupAsHost(params: URLSearchParams, seed: number, game: GameInstance): void {
    const host = params.get('host') !== null ? params.get('host') : null
    const session = new PeerSession({ name: 'temp', seed, game: game as unknown as PeerSessionGame })

    SaveGame.getInstance().setWorldSeed(seed)
    if (SaveGame.getInstance().gameSaved()) {
      session.setChangedBlocks(SaveGame.getInstance().getChangedBlocks())
    }

    session.initNewGame(host).then((code) => {
      this.setHostUrl(params, code)
      game.initialize({
        seed,
        player: session.getPlayer() as unknown as GameChatPlayer,
        network: session,
      })
      game.setChangedBlockHandler(session.changedBlockHandler as unknown as GameChangedBlockHandler)
    })

    game.setName = (name: string): void => {
      session.setName(name)
    }
  }

  private setHostUrl(params: URLSearchParams, code: string): void {
    if ('URLSearchParams' in window) {
      params.set('host', code)
      history.pushState({}, code, '?' + params.toString())
    }
  }

  private start(response: string): void {
    const game = Game.getInstance()
    let seed = Math.floor(Math.random() * 99999999999999)
    const params = new URL(document.location.href).searchParams

    if (SaveGame.getInstance().gameSaved()) {
      seed = SaveGame.getInstance().getWorldSeed() as number
    }

    game.noWebrtcJoin = false
    const environment = new Environment()

    if (environment.isMobile) {
      void this.showElementById('mobile')
    } else if (environment.isWebGLSupported) {
      const multiplayerEnabled = (JSON.parse(response) as { multiplayerEnabled: string }).multiplayerEnabled

      if (environment.isSinglePlayer || multiplayerEnabled !== 'true') {
        this.setupAsSinglePlayer(seed, game)
      } else if (params.get('join') === null) {
        this.setupAsHost(params, seed, game)
      } else if (environment.isWebRTCSupported) {
        this.setupAsClient(params, game)
      } else {
        this.setupAsHost(params, seed, game)
        game.noWebrtcJoin = true
      }
    } else {
      void this.showElementById('webgl_webrtc')
    }
  }

  constructor() {
    Network.init()
    Network.executeXhr('/game/multiplayer-enabled', 'get').then(
      (response) => this.start(response),
      () => this.start(JSON.stringify({ multiplayerEnabled: 'false' })),
    )
  }

  private showElementById(id: string): void {
    const element = document.getElementById(id)
    if (element !== null) {
      element.style.display = 'block'
    }
  }
}

new App()
