import SaveGame from './save-game.ts'
import Environment from './environment.ts'
import keyCodes from './vkey.ts'
import type { Noa } from 'noa-engine'

export interface PauseMenu {
  isOpen: boolean
  mouseIsOut: boolean
  open(): void
  close(skipPointerLock?: boolean): void
  mouseout(event: MouseEvent): void
  mousemove(event: MouseEvent): void
  press(event: MouseEvent): void
  redraw(): void
  resize(): void
}

interface MenuButton {
  str: string
  x: number
  y: number
  over: boolean
  func: (() => void) | null
  widthscale: number
  key: string | null
  draw(): void
}

interface KeyBindingInputs {
  unbind(action: string | null): void
  bind(action: string | null, key: string): void
}

type PauseEngine = Noa & { inputs: Noa['inputs'] & KeyBindingInputs }

export default function createPauseMenuModule(engine: Noa, singlePlayer?: boolean): PauseMenu {
  const menuEngine = engine as PauseEngine

  let scale = 2
  let imageScale = scale + 1
  let width = window.innerWidth
  let height = window.innerHeight
  let hoveredIndex: number | null = null
  let topOffset = Math.floor(height * 0.5) - scale * 120
  let centerX = Math.floor(width * 0.5)
  let selectedIndex: number | null = null
  let copyHighlighted = false

  const canvas = document.createElement('canvas') as HTMLCanvasElement
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d') as CanvasRenderingContext2D
  context.imageSmoothingEnabled = false
  const menuElement = document.getElementById('menu') as HTMLElement
  menuElement.appendChild(canvas)
  menuElement.style.width = width + 'px'
  menuElement.style.height = height + 'px'

  const webRTCSupported = new Environment().isWebRTCSupported

  const searchParams = new URLSearchParams(window.location.search)
  let url = window.location.href
  if (searchParams.has('size')) {
    searchParams.delete('size')
  }
  if (searchParams.has('host')) {
    url = window.location.href.split('?')[0]
    const host = searchParams.get('host') as string
    searchParams.delete('host')
    searchParams.append('join', host)
    url += '?' + searchParams.toString()
  }
  const copyTextarea = document.querySelector('.js-copytextarea') as HTMLTextAreaElement
  copyTextarea.value = url

  const buttonImage = new Image()
  buttonImage.src = 'assets/textures/button.png'
  const buttonOverImage = new Image()
  buttonOverImage.src = 'assets/textures/button_over.png'

  function drawText(text: string, x: number, y: number, color?: string): void {
    context.font = scale * 12 + 'px Minecraft'
    context.textBaseline = 'alphabetic'
    context.textAlign = 'center'
    const shadow = scale * 2
    context.fillStyle = 'rgb(63,63,63)'
    context.fillText(text, x + shadow, y + shadow)
    context.fillStyle = color || 'rgb(255,255,255)'
    context.fillText(text, x, y)
  }

  function createButton(text: string, x: number, y: number, func: (() => void) | null): MenuButton {
    return {
      str: text,
      x,
      y,
      over: false,
      func,
      widthscale: 1,
      key: null,
      draw(): void {
        let image = buttonImage
        if (this.over) {
          image = buttonOverImage
        }
        context.drawImage(
          image,
          centerX + this.x * scale - buttonImage.width * 0.5 * imageScale * this.widthscale,
          topOffset + this.y * scale,
          buttonImage.width * imageScale * this.widthscale,
          buttonImage.height * imageScale,
        )
        let color = 'rgb(255,255,255)'
        if (this.over) {
          color = 'rgb(255,255,160)'
        }
        drawText(this.str, centerX + this.x * scale, topOffset + this.y * scale + scale * 19, color)
      },
    }
  }

  let currentPage: MenuButton[] | null = null
  const mainPage: MenuButton[] = []
  const optionsPage: MenuButton[] = []
  const generatePage: MenuButton[] = []
  const savePage: MenuButton[] = []
  const loadPage: MenuButton[] = []
  const controlsPage: MenuButton[] = []

  function backToMainMenu(): void {
    currentPage = mainPage
    pauseMenu.redraw()
    hoveredIndex = null
  }

  function finishOptions(): void {
    if (selectedIndex != null) {
      finishKeyBinding()
      selectedIndex = null
    }
    let drawDistanceText = 'FAR'
    if (menuEngine.settings.drawDistance == 1) {
      drawDistanceText = 'NORMAL'
    }
    if (menuEngine.settings.drawDistance == 2) {
      drawDistanceText = 'SHORT'
    }
    if (menuEngine.settings.drawDistance == 3) {
      drawDistanceText = 'TINY'
    }
    drawDistanceButton.str = 'Render distance: ' + drawDistanceText
    currentPage = optionsPage
    pauseMenu.redraw()
    hoveredIndex = null
  }

  function copyUrl(): void {
    const textarea = document.querySelector('.js-copytextarea') as HTMLTextAreaElement
    textarea.focus()
    textarea.select()
    copyHighlighted = true
    pauseMenu.redraw()
    setTimeout(function (): void {
      copyHighlighted = false
      pauseMenu.redraw()
    }, 250)
    try {
      document.execCommand('copy')
    } catch {}
  }

  function setWorldSize(size: string): void {
    const params = new URLSearchParams(window.location.search)
    let baseUrl = window.location.href.split('?')[0]
    if (params.has('size')) {
      params.set('size', size)
    } else {
      params.append('size', size)
    }
    if (params.has('join')) {
      params.delete('join')
    }
    SaveGame.getInstance().clearData()
    let worldSize = 128
    if (size == 'small') {
      worldSize = 128
    }
    if (size == 'normal') {
      worldSize = 256
    }
    if (size == 'huge') {
      worldSize = 512
    }
    SaveGame.getInstance().setWorldSize(worldSize)
    baseUrl += '?' + params.toString()
    window.location.href = baseUrl
  }

  function startKeyBinding(): void {
    if (selectedIndex != null) {
      finishKeyBinding()
    }
    selectedIndex = hoveredIndex
    const button = currentPage![hoveredIndex!]
    const text = button.str
    button.str = '> ' + text + ' <'
    button.over = true
    button.draw()
    addKeyListener()
  }

  function finishKeyBinding(): void {
    const button = currentPage![selectedIndex!]
    const text = button.str
    button.str = text.substring(2, text.length - 2)
    button.draw()
    selectedIndex = null
    removeKeyListener()
  }

  function addKeyListener(): void {
    document.addEventListener('keydown', onKeyDown, false)
  }

  function removeKeyListener(): void {
    document.removeEventListener('keydown', onKeyDown)
  }

  function stripArrows(text: string): string {
    let result = text
    const leading = result.indexOf('>')
    if (leading == 0) {
      result = result.substring(1, result.length)
    }
    const trailing = result.lastIndexOf('<')
    if (trailing == result.length - 1) {
      result = result.substring(0, trailing)
    }
    return result
  }

  function onKeyDown(event: KeyboardEvent): void {
    let pressedKey = keyCodes[event.keyCode]

    const action = currentPage![selectedIndex!].key
    menuEngine.inputs.unbind(action)
    menuEngine.inputs.bind(action, pressedKey)
    ;(menuEngine.settings as Record<string, unknown>)[String(action)] = pressedKey
    menuEngine.emit('saveSettings')

    pressedKey = stripArrows(pressedKey)
    const button = currentPage![selectedIndex!]
    if (button.key == null) {
      finishKeyBinding()
      return
    }
    const text = button.str
    button.str = text.substring(2, text.length - 2).split(':')[0] + ': ' + pressedKey.toUpperCase()
    button.draw()
    selectedIndex = null
    removeKeyListener()
  }

  mainPage.push(createButton('Options...', 0, 20, finishOptions))
  mainPage.push(createButton('Generate new level...', 0, 60, function (): void {
    currentPage = generatePage
    pauseMenu.redraw()
    hoveredIndex = null
  }))
  if (!webRTCSupported || singlePlayer) {
    mainPage.push(createButton('Save level..', 0, 100, function (): void {
      currentPage = savePage
      pauseMenu.redraw()
      hoveredIndex = null
    }))
    mainPage.push(createButton('Load level..', 0, 140, function (): void {
      currentPage = loadPage
      pauseMenu.redraw()
      hoveredIndex = null
    }))
  } else {
    mainPage.push(createButton('Copy', 0, 140, copyUrl))
    mainPage.push(createButton('Copy Hidden', 0, 100, copyUrl))
  }
  mainPage.push(createButton('Back to game', 0, 230, function (): void {
    pauseMenu.close()
  }))

  let toggleLabel = 'ON'
  if (!menuEngine.settings.music) {
    toggleLabel = 'OFF'
  }
  const musicButton = createButton('Music: ' + toggleLabel, 0, -20, function (): void {
    menuEngine.emit('toggleMusic')
    let label = 'ON'
    if (!menuEngine.settings.music) {
      label = 'OFF'
    }
    musicButton.str = 'Music: ' + label
    musicButton.over = true
    pauseMenu.redraw()
  })
  optionsPage.push(musicButton)

  toggleLabel = 'ON'
  if (!menuEngine.settings.sound) {
    toggleLabel = 'OFF'
  }
  const soundButton = createButton('Sound: ' + toggleLabel, 0, 20, function (): void {
    menuEngine.emit('toggleSound')
    let label = 'ON'
    if (!menuEngine.settings.sound) {
      label = 'OFF'
    }
    soundButton.str = 'Sound: ' + label
    soundButton.over = true
    pauseMenu.redraw()
  })
  optionsPage.push(soundButton)

  toggleLabel = 'ON'
  if (!menuEngine.settings.invert) {
    toggleLabel = 'OFF'
  }
  const invertButton = createButton('Invert mouse: ' + toggleLabel, 0, 60, function (): void {
    menuEngine.emit('toggleInvertMouse')
    let label = 'ON'
    if (!menuEngine.settings.invert) {
      label = 'OFF'
    }
    invertButton.str = 'Invert mouse: ' + label
    invertButton.over = true
    pauseMenu.redraw()
  })
  optionsPage.push(invertButton)

  toggleLabel = 'ON'
  if (!menuEngine.settings.fps) {
    toggleLabel = 'OFF'
  }
  const fpsButton = createButton('Show FPS: ' + toggleLabel, 0, 100, function (): void {
    menuEngine.emit('toggleFps')
    let label = 'ON'
    if (!menuEngine.settings.fps) {
      label = 'OFF'
    }
    fpsButton.str = 'Show FPS: ' + label
    fpsButton.over = true
    pauseMenu.redraw()
  })
  optionsPage.push(fpsButton)

  const drawDistanceButton = createButton('Render distance: FAR', 0, 140, function (): void {
    menuEngine.emit('cycleDrawDistance')
    let drawDistanceText = 'FAR'
    if (menuEngine.settings.drawDistance == 1) {
      drawDistanceText = 'NORMAL'
    }
    if (menuEngine.settings.drawDistance == 2) {
      drawDistanceText = 'SHORT'
    }
    if (menuEngine.settings.drawDistance == 3) {
      drawDistanceText = 'TINY'
    }
    drawDistanceButton.str = 'Render distance: ' + drawDistanceText
    drawDistanceButton.over = true
    pauseMenu.redraw()
  })
  optionsPage.push(drawDistanceButton)

  optionsPage.push(createButton('Controls...', 0, 200, function (): void {
    currentPage = controlsPage
    pauseMenu.redraw()
    hoveredIndex = null
  }))
  optionsPage.push(createButton('Done', 0, 260, backToMainMenu))

  generatePage.push(createButton('Small', 0, 50, function (): void {
    setWorldSize('small')
  }))
  generatePage.push(createButton('Normal', 0, 100, function (): void {
    setWorldSize('normal')
  }))
  generatePage.push(createButton('Huge', 0, 150, function (): void {
    setWorldSize('huge')
  }))
  generatePage.push(createButton('Cancel', 0, 200, backToMainMenu))

  savePage.push(createButton('Cancel', 0, 260, backToMainMenu))
  loadPage.push(createButton('Cancel', 0, 260, backToMainMenu))

  const forwardButton = createButton('Forward: ' + stripArrows(menuEngine.settings.forward).toUpperCase(), -115, -20, startKeyBinding)
  controlsPage.push(forwardButton)
  const leftButton = createButton('Left: ' + stripArrows(menuEngine.settings.left).toUpperCase(), 115, -20, startKeyBinding)
  controlsPage.push(leftButton)
  const backButton = createButton('Back: ' + stripArrows(menuEngine.settings.backward).toUpperCase(), -115, 20, startKeyBinding)
  controlsPage.push(backButton)
  const rightButton = createButton('Right: ' + stripArrows(menuEngine.settings.right).toUpperCase(), 115, 20, startKeyBinding)
  controlsPage.push(rightButton)
  const jumpButton = createButton('Jump: ' + stripArrows(menuEngine.settings.jump).toUpperCase(), -115, 60, startKeyBinding)
  controlsPage.push(jumpButton)
  const buildButton = createButton('Build: ' + stripArrows(menuEngine.settings.build).toUpperCase(), 115, 60, startKeyBinding)
  controlsPage.push(buildButton)
  const chatButton = createButton('Chat: ' + stripArrows(menuEngine.settings.chat).toUpperCase(), -115, 100, startKeyBinding)
  controlsPage.push(chatButton)
  const fogButton = createButton('Toggle fog: ' + stripArrows(menuEngine.settings.fog).toUpperCase(), 115, 100, startKeyBinding)
  controlsPage.push(fogButton)
  const saveLocButton = createButton('Save location: ' + stripArrows(menuEngine.settings.saveLoc).toUpperCase(), -115, 140, startKeyBinding)
  controlsPage.push(saveLocButton)
  const loadLocButton = createButton('Load location: ' + stripArrows(menuEngine.settings.loadLoc).toUpperCase(), 115, 140, startKeyBinding)
  controlsPage.push(loadLocButton)

  forwardButton.widthscale = 0.7
  leftButton.widthscale = 0.7
  backButton.widthscale = 0.7
  rightButton.widthscale = 0.7
  jumpButton.widthscale = 0.7
  buildButton.widthscale = 0.7
  chatButton.widthscale = 0.7
  fogButton.widthscale = 0.7
  saveLocButton.widthscale = 0.7
  loadLocButton.widthscale = 0.7

  forwardButton.key = 'forward'
  leftButton.key = 'left'
  backButton.key = 'backward'
  rightButton.key = 'right'
  jumpButton.key = 'jump'
  buildButton.key = 'build'
  chatButton.key = 'chat'
  fogButton.key = 'fog'
  saveLocButton.key = 'saveLoc'
  loadLocButton.key = 'loadLoc'

  controlsPage.push(createButton('Done', 0, 260, finishOptions))

  currentPage = mainPage

  const navigatorWithTouch = navigator as Navigator & { msMaxTouchPoints?: number }
  const isTouchDevice = 'ontouchstart' in window || navigatorWithTouch.msMaxTouchPoints

  const pauseMenu: PauseMenu = {
    isOpen: false,
    mouseIsOut: false,
    open(): void {
      if (!isTouchDevice) {
        currentPage = mainPage
        pauseMenu.redraw()
        menuElement.style.display = 'block'
        menuElement.addEventListener('mousemove', this.mousemove, false)
        menuElement.addEventListener('mouseout', this.mouseout)
        document.addEventListener('mousedown', this.press, false)
        document.exitPointerLock()
        pauseMenu.isOpen = true
        menuEngine.inputs.state.active = false
      }
    },
    close(skipPointerLock?: boolean): void {
      if (!isTouchDevice) {
        if (selectedIndex != null) {
          finishKeyBinding()
          selectedIndex = null
        }
        menuElement.style.display = 'none'
        menuElement.removeEventListener('mousemove', this.mousemove)
        menuElement.removeEventListener('mouseout', this.mouseout)
        document.removeEventListener('mousedown', this.press)
        if (!skipPointerLock) {
          const container = document.getElementById('noa-container')
          setTimeout(function (): void {
            if (container != null && !pauseMenu.mouseIsOut) {
              container.requestPointerLock()
            }
          }, 200)
        }
        pauseMenu.isOpen = false
        menuEngine.inputs.state.active = true
      }
    },
    mouseout(_event: MouseEvent): void {
      pauseMenu.mouseIsOut = true
    },
    mousemove(event: MouseEvent): void {
      pauseMenu.mouseIsOut = false
      const mouseX = event.layerX
      const mouseY = event.layerY
      let hoverCandidate: number | null = null
      for (let i = 0; i < currentPage!.length; i++) {
        const button = currentPage![i]
        button.over = false
        const left = centerX + button.x * scale - buttonImage.width * 0.5 * imageScale
        const top = topOffset + button.y * scale
        const right = left + buttonImage.width * imageScale
        const bottom = top + buttonImage.height * imageScale
        if (mouseX > left && mouseX < right && mouseY > top && mouseY < bottom) {
          hoverCandidate = i
          break
        }
      }
      if (hoverCandidate != null && hoverCandidate != hoveredIndex) {
        currentPage![hoverCandidate].over = true
        pauseMenu.redraw()
      }
      if (hoverCandidate == null && hoveredIndex != null) {
        currentPage![hoveredIndex].over = false
        pauseMenu.redraw()
      }
      hoveredIndex = hoverCandidate
    },
    press(_event: MouseEvent): void {
      if (hoveredIndex != null && currentPage![hoveredIndex] != null) {
        const func = currentPage![hoveredIndex].func
        if (func != null) {
          func()
        }
      }
    },
    redraw(): void {
      context.clearRect(0, 0, width, height)
      context.strokeStyle = 'rgba(255,255,255,1)'
      context.lineWidth = scale
      context.fillStyle = 'rgba(0,0,0,0.6)'
      context.fillRect(0, 0, width, height)
      let titleY = Math.floor(height * 0.5) - scale * 120
      const titleX = Math.floor(width * 0.5)
      let title = 'Game menu'
      if (currentPage === optionsPage) {
        title = 'Options'
        titleY -= scale * 40
      }
      if (currentPage === generatePage) {
        title = 'Generate new level'
      }
      if (currentPage === savePage) {
        title = 'Save level'
      }
      if (currentPage === loadPage) {
        title = 'Load level'
      }
      if (currentPage === controlsPage) {
        title = 'Controls'
        titleY -= scale * 40
      }
      drawText(title, titleX, titleY)
      if (currentPage === savePage || currentPage === loadPage) {
        drawText('<html>', titleX, titleY + scale * 120)
      }
      for (let i = 0; i < currentPage!.length; i++) {
        currentPage![i].draw()
      }
      if (currentPage === mainPage && webRTCSupported) {
        const boxWidth = scale * 300
        const boxHeight = scale * 30
        context.fillStyle = 'rgba(0,0,0,1)'
        if (copyHighlighted) {
          context.fillStyle = 'rgba(127,127,127,1)'
        }
        context.fillRect(width * 0.5 - boxWidth * 0.5, height * 0.5 - scale * 20, boxWidth, boxHeight)
        context.save()
        context.rect(width * 0.5 - boxWidth * 0.5, height * 0.5 - scale * 20, boxWidth, boxHeight)
        context.clip()
        drawText(url, titleX, height * 0.5 - scale * 0)
        context.restore()
        context.strokeRect(width * 0.5 - boxWidth * 0.5, height * 0.5 - scale * 20, boxWidth, boxHeight)
      }
    },
    resize(): void {
      scale = 2
      if (window.innerHeight < 600) {
        scale = 1
      }
      imageScale = scale * 1.5
      width = window.innerWidth
      height = window.innerHeight
      topOffset = Math.floor(height * 0.5) - scale * 120
      centerX = Math.floor(width * 0.5)
      canvas.width = width
      canvas.height = height
      menuElement.style.width = width + 'px'
      menuElement.style.height = height + 'px'
      context.imageSmoothingEnabled = false
      if (pauseMenu.isOpen) {
        pauseMenu.redraw()
      }
    },
  }

  pauseMenu.resize()
  pauseMenu.close()
  return pauseMenu
}
