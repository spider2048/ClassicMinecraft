import type { Noa } from 'noa-engine'

export interface ConnectionOverlay {
  isOpen: boolean
  tick(): void
  show(reason: number): void
  resize(): void
  hide(): void
  mousemove(event: MouseEvent): void
  press(event: MouseEvent): void
  keydown(event: KeyboardEvent): void
  keypress(event: KeyboardEvent): void
  redraw(): void
  isWebRTCSupported: boolean
}

interface GameSettings {
  username?: string | null
}

interface GameHostInfo {
  hostName: string
  maxPlayers: number
  playerCount: number
}

interface GameLike {
  settings?: GameSettings
  hostInfo: GameHostInfo
  emit(event: string): void
  setName(name: string): void
  inputs?: { state: { active: boolean } }
}

interface Button {
  str: string
  x: number
  y: number
  over: boolean
  func: () => void
  widthscale: number
  key: null
  draw(this: Button): void
}

type Engine = Noa | Record<string, never>

function overlay(engine: Engine): ConnectionOverlay {
  const game = engine as unknown as GameLike

  let scale = 2
  let buttonscale = scale + 1
  const patternScale = 8
  let width = window.innerWidth
  let height = window.innerHeight
  let mouseOverButton: number | null = null
  const tickRate = 500
  let lastTick = 0
  let blinkCount = 0
  let blinkCopy = false
  let ypos = Math.floor(height * 0.5) - scale * 120
  let center = Math.floor(width * 0.5)

  const urlParams = new URLSearchParams(window.location.search)
  let url = window.location.href.split('?')[0]
  if (urlParams.has('size')) {
    urlParams.delete('size')
  }
  if (urlParams.has('host')) {
    const value = urlParams.get('host')
    urlParams.delete('host')
    urlParams.append('join', value!)
    url += '?' + urlParams.toString()
    if ((history as { pushState?: unknown }).pushState) {
      window.history.pushState({ path: url }, '', url)
    }
  } else {
    url = window.location.href
  }

  const copyTextarea = document.querySelector('.js-copytextarea') as HTMLTextAreaElement
  copyTextarea.value = url
  const allowedChars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ,.:-_'*!\\\"#%/()=+?[]{}<>@|$;"

  let username = ''
  if (game.settings && game.settings.username != '' && game.settings.username != null) {
    username = game.settings.username as string
  }

  let state = 0

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')!
  context.imageSmoothingEnabled = false
  const div = document.getElementById('overlay')!
  div.appendChild(canvas)
  div.style.width = width + 'px'
  div.style.height = height + 'px'

  const patternSize = patternScale * 16
  const patternCanvas = document.createElement('canvas')
  patternCanvas.width = patternSize
  patternCanvas.height = patternSize
  const patternContext = patternCanvas.getContext('2d')!
  patternContext.imageSmoothingEnabled = false

  let loaded = 0
  const totalLoad = 3
  function checkLoading(): void {
    if (++loaded >= totalLoad) {
      patternContext.drawImage(bg, 0, 0, patternSize, patternSize)
      patternContext.fillStyle = 'rgba(0,0,0,0.7)'
      patternContext.fillRect(0, 0, patternSize, patternSize)
      pattern = context.createPattern(patternCanvas, 'repeat') as CanvasPattern
      obj.redraw()
    }
  }
  const bg = new Image()
  bg.onload = checkLoading
  bg.src = 'assets/textures/dirt.png'
  const button = new Image()
  button.onload = checkLoading
  button.src = 'assets/textures/button.png'
  const button_over = new Image()
  button_over.onload = checkLoading
  button_over.src = 'assets/textures/button_over.png'

  let pattern = context.createPattern(patternCanvas, 'repeat') as CanvasPattern

  function drawText(e: string, t: number, i: number, n?: string): void {
    context.font = scale * 12 + 'px Minecraft'
    context.textBaseline = 'alphabetic'
    context.textAlign = 'center'
    const r = scale * 2
    context.fillStyle = 'rgb(63,63,63)'
    context.fillText(e, t + r, i + r)
    context.fillStyle = n || 'rgb(255,255,255)'
    context.fillText(e, t, i)
  }

  function makeButton(e: string, t: number, i: number, n: () => void): Button {
    return {
      str: e,
      x: t,
      y: i,
      over: false,
      func: n,
      widthscale: 1,
      key: null,
      draw: function (this: Button): void {
        if (this.widthscale < 1) {
          context.fillStyle = 'rgba(0,0,0,1)'
          context.fillRect(center - scale + this.x * scale - button.width * 0.5 * buttonscale * this.widthscale, ypos + this.y * scale, scale * 2 + button.width * buttonscale * this.widthscale, button.height * buttonscale)
        }
        let e = button
        if (this.over) {
          e = button_over
        }
        context.drawImage(e, center + this.x * scale - button.width * 0.5 * buttonscale * this.widthscale, ypos + this.y * scale, button.width * buttonscale * this.widthscale, button.height * buttonscale)
        let t = 'rgb(255,255,255)'
        if (this.over) {
          t = 'rgb(255,255,160)'
        }
        drawText(this.str, center + this.x * scale, ypos + this.y * scale + scale * 19, t)
      },
    }
  }

  function submitUsername(): void {
    const e = username.trim()
    if (e !== game.hostInfo.hostName && e.length > 0) {
      game.settings!.username = e
      game.emit('saveSettings')
      game.setName(e)
      obj.hide()
    }
  }

  function copyUrl(): void {
    const e = document.querySelector('.js-copytextarea') as HTMLTextAreaElement
    e.focus()
    e.select()
    blinkCopy = true
    obj.redraw()
    setTimeout(function (): void {
      blinkCopy = false
      obj.redraw()
    }, 250)
    try {
      document.execCommand('copy')
    } catch {}
  }

  function newGame(): void {
    const e = window.location.href.split('?')[0]
    window.location.href = e
  }

  function takeOverHost(): void {
    const e = window.location.href.split('?')[0]
    window.location.href = e
  }

  function newGameWebrtc(): void {
    obj.show(0)
  }

  const startButtonHost = makeButton('Start', 78, 170, submitUsername)
  startButtonHost.widthscale = 0.5
  const startButtonClient = makeButton('Start', 0, 130, submitUsername)
  const copyButton = makeButton('Copy', 0, 80, copyUrl)
  const copyButtonHidden = makeButton('Copy Hidden', 0, 40, copyUrl)
  const newgameButton = makeButton('Launch a new game', 0, 130, newGame)
  const newgameHostButton = makeButton('Relaunch the game as a host', 0, 120, takeOverHost)
  const newgameButtonNoWebrtc = makeButton('Launch a new game', 0, 130, newGameWebrtc)

  const array0 = [startButtonHost, copyButton, copyButtonHidden]
  const array1 = [startButtonClient]
  const array2 = [newgameButton]
  const array3 = [newgameHostButton]
  const array4 = [newgameButton]
  const array5 = [newgameButton]
  const array6 = [newgameButtonNoWebrtc]
  // The individual arrays are selected only through eval("array" + state).
  void [array0, array1, array2, array3, array4, array5, array6]
  let activeArray = array1

  const obj: ConnectionOverlay = {
    isOpen: true,
    show: function show(this: ConnectionOverlay, openState: number): void {
      state = openState
      if (state == 1 && !obj.isWebRTCSupported) {
        state = 6
      }
      activeArray = eval('array' + state) as Button[]
      document.addEventListener('keypress', obj.keypress, false)
      document.addEventListener('keydown', obj.keydown, false)
      div.addEventListener('mousemove', this.mousemove, false)
      document.addEventListener('mousedown', this.press, false)
      obj.isOpen = true
      obj.redraw()
      div.style.display = 'block'
      document.exitPointerLock()
      if (game.inputs) {
        game.inputs.state.active = false
      }
    },
    hide: function (this: ConnectionOverlay): void {
      document.removeEventListener('keypress', obj.keypress)
      document.removeEventListener('keydown', obj.keydown)
      div.removeEventListener('mousemove', this.mousemove)
      document.removeEventListener('mousedown', this.press)
      obj.isOpen = false
      div.style.display = 'none'
      const e = document.getElementById('noa-container')
      setTimeout(function (): void {
        if (e != null) {
          e.requestPointerLock()
        }
      }, 200)
      if (game.inputs) {
        game.inputs.state.active = true
      }
    },
    mousemove: function (e: MouseEvent): void {
      const t = e.layerX
      const i = e.layerY
      let n: number | null = null
      for (let r = 0; r < activeArray.length; r++) {
        const o = activeArray[r]
        const a = center + o.x * scale - button.width * 0.5 * buttonscale * o.widthscale
        const s = ypos + o.y * scale
        const c = a + button.width * buttonscale * o.widthscale
        const u = s + button.height * buttonscale
        if (t > a && t < c && i > s && i < u) {
          n = r
          break
        }
      }
      if (n != null && n != mouseOverButton) {
        activeArray[n].over = true
        obj.redraw()
      }
      if (n == null && mouseOverButton != null) {
        activeArray[mouseOverButton].over = false
        obj.redraw()
      }
      mouseOverButton = n
    },
    press: function (_e: MouseEvent): void {
      if (activeArray[mouseOverButton as number] != null) {
        const t = activeArray[mouseOverButton as number].func
        if (t != null) {
          t()
        }
      }
    },
    keydown: function (e: KeyboardEvent): void {
      if (e.keyCode != 13) {
        if (e.keyCode == 8 && username.length > 0) {
          username = username.substring(0, username.length - 1)
        }
        obj.redraw()
      } else {
        submitUsername()
      }
    },
    keypress: function (e: KeyboardEvent): void {
      const t = e.key
      if (allowedChars.indexOf(t) >= 0 && username.length < 32) {
        username += t
      }
      obj.redraw()
    },
    tick: function (): void {
      const e = performance.now()
      if (!(e < lastTick + tickRate)) {
        blinkCount++
        obj.redraw()
        lastTick = e
      }
    },
    redraw: function (): void {
      context.clearRect(0, 0, width, height)
      if (state <= 1 || state == 3) {
        context.fillStyle = 'rgba(0,0,0,0.6)'
        context.fillRect(0, 0, width, height)
      } else {
        context.fillStyle = pattern
        context.fillRect(0, 0, width, height)
      }
      context.font = scale * 14 + 'px Minecraft, sans-serif'
      context.textBaseline = 'alphabetic'
      context.textAlign = 'center'
      context.strokeStyle = 'rgba(255,255,255,1)'
      context.lineWidth = scale
      let e = 0
      let t = 0
      let i = 0
      let n = 0
      let r = 0
      let o = ''
      if (state == 0) {
        drawText('Game generated!', center, ypos - scale * 10)
        if (obj.isWebRTCSupported) {
          drawText('You are the host. You can invite some (' + (game.hostInfo.maxPlayers - 1) + ') friends to join you.', center, ypos + scale * 24)
          t = scale * 300
          i = scale * 30
          copyButtonHidden.draw()
          context.fillStyle = 'rgba(0,0,0,1)'
          if (blinkCopy) {
            context.fillStyle = 'rgba(127,127,127,1)'
          }
          context.fillRect(width * 0.5 - t * 0.5, height * 0.5 - scale * 80, t, i)
          context.save()
          context.rect(width * 0.5 - t * 0.5, height * 0.5 - scale * 80, t, i)
          context.clip()
          drawText(url, center, ypos + scale * 60)
          context.restore()
          context.strokeRect(width * 0.5 - t * 0.5, height * 0.5 - scale * 80, t, i)
          copyButton.draw()
          e = scale * 40
        } else {
          drawText('Your current browser does not have support for WebRTC.', center, ypos + scale * 24)
          drawText('That means you can only play in single player mode.', center, ypos + scale * 41)
          drawText('Please use another browser to play multiplayer,', center, ypos + scale * 58)
          startButtonHost.y = 130
        }
        drawText('Pick a username and start the game.', center, ypos + scale * 115 + e)
        t = scale * 150
        i = scale * 30
        n = scale * -78
        context.fillStyle = 'rgba(0,0,0,1)'
        context.fillRect(n + width * 0.5 - t * 0.5, height * 0.5 + scale * 10 + e, t, i)
        context.save()
        context.rect(n + width * 0.5 - t * 0.5, height * 0.5 + scale * 10 + e, t, i)
        context.clip()
        drawText(username, center + n, ypos + scale * 150 + e)
        r = context.measureText(username).width
        if (blinkCount % 2 == 0) {
          context.fillStyle = 'rgba(255,255,255,1)'
          context.fillRect(n + center + r * 0.5, ypos + scale * 135 + e, scale, scale * 20)
        }
        context.restore()
        context.strokeRect(width * 0.5 - t * 0.5 + n, height * 0.5 + scale * 10 + e, t, i)
        startButtonHost.draw()
        drawText('Left click to place or mine blocks (right click to toggle).', center, ypos + scale * 190 + e)
      }
      if (state == 1) {
        o = 'Welcome!'
        if (game.hostInfo.hostName != 'temp') {
          o = 'Welcome to "' + game.hostInfo.hostName + '".'
        }
        drawText(o, center, ypos + scale * 0)
        drawText(' You are player ' + game.hostInfo.playerCount + ' of ' + game.hostInfo.maxPlayers + '.', center, ypos + scale * 17)
        drawText('Pick a username and start the game.', center, ypos + scale * 115 + (e = scale * -40))
        t = scale * 300
        i = scale * 30
        context.fillStyle = 'rgba(0,0,0,1)'
        context.fillRect(width * 0.5 - t * 0.5, height * 0.5 + scale * 10 + e, t, i)
        context.save()
        context.rect(width * 0.5 - t * 0.5, height * 0.5 + scale * 10 + e, t, i)
        context.clip()
        drawText(username, center, ypos + scale * 150 + e)
        r = context.measureText(username).width
        if (blinkCount % 2 == 0) {
          context.fillStyle = 'rgba(255,255,255,1)'
          context.fillRect(center + r * 0.5, ypos + scale * 135 + e, scale, scale * 20)
        }
        context.restore()
        context.strokeRect(width * 0.5 - t * 0.5, height * 0.5 + scale * 10 + e, t, i)
        startButtonClient.draw()
        drawText('Left click to place or mine blocks (right click to toggle).', center, ypos + scale * 240 + e)
      }
      if (state == 2) {
        drawText('The game you are trying to join is full.', center, ypos + scale * 88)
        drawText('Come back later or host you own game.', center, ypos + scale * 105)
        newgameButton.draw()
      }
      if (state == 3) {
        drawText('The End!', center, ypos + scale * 4)
        drawText('The host left the game.', center, ypos + scale * 38)
        drawText('If you launch a new game you will become the host and be able to', center, ypos + scale * 75)
        drawText('invite friends. The new game will be based on this world.', center, ypos + scale * 92)
        newgameHostButton.draw()
      }
      if (state == 4) {
        drawText("The game you are trying to join doesn't exist.", center, ypos + scale * 88)
        drawText('You can still host a new game and invite your friends.', center, ypos + scale * 105)
        newgameButton.draw()
      }
      if (state == 5) {
        drawText('You were kicked!', center, ypos + scale * 88)
        drawText('You can host a new game and invite your own friends.', center, ypos + scale * 105)
        newgameButton.draw()
      }
      if (state == 6) {
        drawText('Your current browser does not have support for WebRTC.', center, ypos + scale * 71)
        drawText('If you want to join a game, please use another browser.', center, ypos + scale * 88)
        drawText('Or you can launch a single player game.', center, ypos + scale * 105)
        newgameButtonNoWebrtc.draw()
      }
    },
    resize: function (): void {
      scale = 2
      if (window.innerHeight < 600) {
        scale = 1
      }
      buttonscale = scale * 1.5
      width = window.innerWidth
      height = window.innerHeight
      center = Math.floor(width * 0.5)
      ypos = Math.floor(height * 0.5) - scale * 120
      canvas.width = width
      canvas.height = height
      div.style.width = width + 'px'
      div.style.height = height + 'px'
      context.imageSmoothingEnabled = false
      obj.redraw()
    },
    isWebRTCSupported: false,
  }

  try {
    const remoteConnection = new RTCPeerConnection()
    remoteConnection.ondatachannel = function (_event: Event): void {}
    obj.isWebRTCSupported = true
  } catch {}
  obj.hide()
  return obj
}

export default function createConnectionOverlayModule(engine: Engine): ConnectionOverlay {
  return overlay(engine)
}
