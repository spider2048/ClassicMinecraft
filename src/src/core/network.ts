import { backendBaseUrl } from './backend-base-url.ts'

// Native Promise replaces the recovered es6-promise alias.

interface SignalingEnvelope {
  t: string
  m: {
    f: string
    t: string
    o: string
  }
  p: {
    signal: string
  }
}

interface DataMessage {
  payload: { signal?: unknown; [key: string]: unknown }
  meta: { t: string; f: string; [key: string]: unknown }
  msgEvent: unknown
  to: string
  from: string
}

type DataListener = (message: DataMessage) => void

type NewGame = {
  code: string
  [key: string]: unknown
}

export class Network {
  static baseUrl: string
  static socket: WebSocket | null = null

  static init(): void {
    Network.baseUrl = backendBaseUrl
    Network.socket = null
  }

  static getICECandidates(gameCode: string): Promise<unknown[]> {
    return new Promise<unknown[]>((resolve) => {
      Network.executeXhr(`/get-ice-candidates/${gameCode}`, 'get').then((response) => {
        const parsed = JSON.parse(response) as { v: { iceServers: unknown[] } }
        resolve([parsed.v.iceServers])
      })
    })
  }

  static getNewGame(): Promise<NewGame> {
    return new Promise<NewGame>((resolve) => {
      Network.executeXhr('/game', 'get').then((response) => {
        const game = JSON.parse(response) as NewGame
        resolve(game)
        setInterval(() => {
          Network.executeXhr(`/game/${game.code}/heartbeat`, 'put').then(() => {})
        }, 30000)
      })
    })
  }

  static getGame(gameCode: string | null | undefined): Promise<NewGame | null> {
    if (gameCode == null) {
      return Network.getNewGame()
    }
    return new Promise<NewGame | null>((resolve) => {
      Network.executeXhr(`/game/${gameCode}`, 'get').then(
        (response) => {
          resolve(JSON.parse(response) as NewGame)
        },
        () => {
          resolve(null)
        },
      )
    })
  }

  static async listenForData(_gameCode: string, callback: DataListener): Promise<void> {
    if (Network.socket === null) {
      console.log('no socket!')
      return
    }
    Network.socket.addEventListener('message', (event: MessageEvent) => {
      const data = JSON.parse(event.data as string)
      const message: DataMessage = {
        payload: data.p,
        meta: data.m,
        msgEvent: data.o,
        to: data.m.t,
        from: data.m.f,
      }
      callback(message)
    })
  }

  static async createSignalingChannel(gameCode: string, peerId: string): Promise<void> {
    return new Promise<void>((resolve) => {
      const openSocket = async (): Promise<void> => {
        await Network.executeXhr(`/create-channel/${gameCode}`, 'get')
        const socket = await Network.getWebSocket(gameCode, peerId)
        Network.socket = socket
        socket.addEventListener('open', () => {
          resolve()
          setInterval(() => {
            socket.send('ping')
          }, 800)
        })
      }
      openSocket()
    })
  }

  static async joinSignalingChannel(gameCode: string, peerId: string): Promise<void> {
    return new Promise<void>((resolve) => {
      const openSocket = async (): Promise<void> => {
        const socket = await Network.getWebSocket(gameCode, peerId)
        Network.socket = socket
        socket.addEventListener('open', () => {
          resolve()
          setInterval(() => {
            socket.send('ping')
          }, 800)
        })
      }
      openSocket()
    })
  }

  static async sendSignalingTo(
    gameCode: string,
    targetId: string,
    senderId: string,
    signal: unknown,
  ): Promise<void> {
    if (Network.socket === null) {
      console.log('no socket!')
      return
    }
    const envelope: SignalingEnvelope = {
      t: 'u',
      m: {
        f: `${gameCode}/${senderId}`,
        t: targetId,
        o: 'message',
      },
      p: {
        signal: JSON.stringify(signal),
      },
    }
    Network.socket.send(JSON.stringify(envelope))
  }

  static async getWebSocket(gameCode: string, peerId: string): Promise<WebSocket> {
    const tokenResponse = await Network.executeXhr(`/get-signaling-token/${gameCode}/${peerId}`, 'get')
    const token = (JSON.parse(tokenResponse) as { v: string }).v
    const hostResponse = await Network.executeXhr(`/get-signaling-host/${gameCode}/${peerId}`, 'get')
    const host = (JSON.parse(hostResponse) as { v: string }).v
    return new WebSocket(`${host}/v2/${token}`)
  }

  static addPlayerToGame(gameCode: string): Promise<unknown> {
    return new Promise<unknown>((resolve) => {
      Network.executeXhr(`/game/${gameCode}`, 'put').then((response) => {
        resolve(JSON.parse(response))
      })
    })
  }

  static pathUrl(path: string): string {
    return Network.baseUrl + path
  }

  static executeXhr(path: string, method: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
      const xhr = new XMLHttpRequest()
      xhr.open(method, Network.pathUrl(path))
      xhr.onreadystatechange = () => {
        if (xhr.readyState === 4 && xhr.status === 404) {
          reject()
        }
      }
      xhr.send()
      xhr.onload = () => {
        resolve(xhr.responseText)
      }
      xhr.onerror = (error: Event) => {
        console.log(error)
        reject(error)
      }
    })
  }
}
