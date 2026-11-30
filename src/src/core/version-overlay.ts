export interface VersionOverlay {
  showFps: boolean
  fps: number
  chunkUpdates: number
  lastRedraw: number
  redrawInterval: number
  redraw(): void
  resize(): void
}

function createVersionOverlay(): VersionOverlay {
  let scale = 2
  const canvas = document.createElement('canvas') as HTMLCanvasElement
  canvas.width = scale * 256
  canvas.height = scale * 34
  const context = canvas.getContext('2d') as CanvasRenderingContext2D
  context.imageSmoothingEnabled = false
  const versionElement = document.getElementById('version') as HTMLElement
  versionElement.appendChild(canvas)
  versionElement.style.width = scale * 256 + 'px'
  versionElement.style.height = scale * 34 + 'px'

  const overlay: VersionOverlay = {
    showFps: false,
    fps: 0,
    chunkUpdates: 0,
    lastRedraw: 0,
    redrawInterval: 1000,
    redraw() {
      if (!(performance.now() < overlay.lastRedraw + overlay.redrawInterval)) {
        overlay.lastRedraw = performance.now()
        context.clearRect(0, 0, scale * 256, scale * 34)
        context.font = scale * 14 + 'px Minecraft, sans-serif'
        context.textBaseline = 'alphabetic'
        context.textAlign = 'left'
        const x = scale * 0
        const y = scale * 13
        const shadow = scale * 2
        context.fillStyle = 'rgb(63,63,63)'
        context.fillText('0.0.23a_01', x + shadow, y + shadow)
        if (overlay.showFps) {
          context.fillText(
            overlay.fps + ' fps, ' + overlay.chunkUpdates + ' chunk updates',
            x + shadow,
            y * 2 + scale * 4 + shadow,
          )
        }
        context.fillStyle = 'rgb(255,255,255)'
        context.fillText('0.0.23a_01', x, y)
        if (overlay.showFps) {
          context.fillText(
            overlay.fps + ' fps, ' + overlay.chunkUpdates + ' chunk updates',
            x,
            y * 2 + scale * 4,
          )
        }
        overlay.chunkUpdates = 0
      }
    },
    resize() {
      const oldScale = scale
      scale = 2
      if (window.innerHeight < 600) {
        scale = 1
      }
      if (scale != oldScale) {
        canvas.width = scale * 256
        canvas.height = scale * 34
        versionElement.style.width = scale * 256 + 'px'
        versionElement.style.height = scale * 34 + 'px'
        context.imageSmoothingEnabled = false
        overlay.lastRedraw = 0
        overlay.redraw()
      }
    },
  }

  overlay.resize()
  overlay.redraw()
  return overlay
}

export default createVersionOverlay
