export interface LoadingScreenOverlay {
  headline: string
  task: string
  percent: number
  isOpen: boolean
  show(): void
  hide(): void
  tick(): void
  redraw(): void
  resize(): void
}

export default function createLoadingScreenModule(): LoadingScreenOverlay {
  return (function (_hotbar: unknown): LoadingScreenOverlay {
    let scale = 2
    let width = window.innerWidth
    let height = window.innerHeight
    const canvas = document.createElement('canvas') as HTMLCanvasElement
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext('2d') as CanvasRenderingContext2D
    context.imageSmoothingEnabled = false
    const progressElement = document.getElementById('progress') as HTMLElement
    progressElement.appendChild(canvas)
    progressElement.style.width = width + 'px'
    progressElement.style.height = height + 'px'

    const patternCanvas = document.createElement('canvas') as HTMLCanvasElement
    patternCanvas.width = 128
    patternCanvas.height = 128
    const patternContext = patternCanvas.getContext('2d') as CanvasRenderingContext2D
    patternContext.imageSmoothingEnabled = false

    let loadCount = 0
    const dirtImage = new Image()
    dirtImage.onload = function (this: GlobalEventHandlers): void {
      if (++loadCount >= 1) {
        patternContext.drawImage(this as HTMLImageElement, 0, 0, 128, 128)
        patternContext.fillStyle = 'rgba(0,0,0,0.7)'
        patternContext.fillRect(0, 0, 128, 128)
        pattern = context.createPattern(patternCanvas, 'repeat') as CanvasPattern
        overlay.redraw()
      }
    }
    dirtImage.src = 'assets/textures/dirt.png'
    let pattern = context.createPattern(patternCanvas, 'repeat') as CanvasPattern

    const overlay: LoadingScreenOverlay = {
      headline: 'Generating level',
      task: '',
      percent: 0,
      isOpen: true,
      show() {
        overlay.isOpen = true
        overlay.redraw()
        progressElement.style.display = 'block'
      },
      hide() {
        overlay.isOpen = false
        progressElement.style.display = 'none'
      },
      tick() {
        overlay.redraw()
      },
      redraw() {
        context.clearRect(0, 0, width, height)
        context.fillStyle = 'rgb(0,0,0)'
        context.fillStyle = pattern
        context.fillRect(0, 0, width, height)
        const y = Math.floor(height * 0.5) - scale * 25
        const x = Math.floor(width * 0.5)
        context.font = scale * 14 + 'px Minecraft'
        context.textBaseline = 'alphabetic'
        context.textAlign = 'center'
        const shadow = scale * 2
        context.fillStyle = 'rgb(63,63,63)'
        context.fillText(overlay.headline, x + shadow, y + shadow)
        context.fillText(overlay.task, x + shadow, y + scale * 50 + shadow)
        context.fillStyle = 'rgb(255,255,255)'
        context.fillText(overlay.headline, x, y)
        context.fillText(overlay.task, x, y + scale * 50)
        context.fillStyle = 'rgb(128,128,128)'
        context.fillRect(x - scale * 100, y + scale * 60, scale * 200, scale * 4)
        const progress = Math.min(1, overlay.percent / 100)
        context.fillStyle = 'rgb(128,255,128)'
        context.fillRect(
          x - scale * 100,
          y + scale * 60,
          Math.round(progress * 200) * scale,
          scale * 4,
        )
      },
      resize() {
        if (!overlay.isOpen) {
          return
        }
        scale = 2
        if (window.innerHeight < 600) {
          scale = 1
        }
        width = window.innerWidth
        height = window.innerHeight
        canvas.width = width
        canvas.height = height
        progressElement.style.width = width + 'px'
        progressElement.style.height = height + 'px'
        context.imageSmoothingEnabled = false
        overlay.redraw()
      },
    }

    overlay.resize()
    overlay.hide()
    return overlay
  }((globalThis as unknown as { hotbar: unknown }).hotbar))
}
