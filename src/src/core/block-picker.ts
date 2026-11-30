interface BlockSwapper {
  swap(blockId: number): void
}

export interface SelectionWindow {
  isOpen: boolean
  open(): void
  close(): void
  mousemove(event: MouseEvent): void
  select(event: MouseEvent): void
  redraw(): void
  resize(): void
}

interface HoverCell {
  x: number | null
  y: number | null
}

interface OffsetElement {
  offsetLeft: number
  offsetTop: number
  scrollLeft: number
  scrollTop: number
  offsetParent: OffsetElement | null
}

export default function createSelectionWindow(inventory: object): SelectionWindow {
  const blockInventory = inventory as BlockSwapper
  let scale = 1
  let hasSelection = false
  const previous: HoverCell = { x: 0, y: 0 }
  const current: HoverCell = { x: 0, y: 0 }

  const canvas = document.createElement('canvas') as HTMLCanvasElement
  canvas.width = scale * 480
  canvas.height = scale * 300
  const context = canvas.getContext('2d') as CanvasRenderingContext2D
  context.imageSmoothingEnabled = false
  const previewWindow = document.getElementById('previewWindow') as HTMLElement
  previewWindow.appendChild(canvas)
  previewWindow.style.width = scale * 480 + 'px'
  previewWindow.style.height = scale * 300 + 'px'

  let loadedCount = 0
  let expectedCount = 0
  function onImageLoad(): void {
    if (++loadedCount >= expectedCount) {
      selectionWindow.redraw()
    }
  }

  const previewIds = [2, 9, 3, 4, 13, 14, 8, 6, 5, 16, 15, 11, 12, 23, 22, 21, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39]
  const previews: HTMLImageElement[] = []
  expectedCount = previewIds.length
  for (let d = 0; d < previewIds.length; d++) {
    const image = new Image()
    image.onload = onImageLoad
    image.src = 'assets/textures/previews/' + previewIds[d] + '.png'
    previews[d] = image
  }

  function drawTitle(text: string, x: number, y: number): void {
    context.font = scale * 16 + 'px Minecraft'
    context.textBaseline = 'alphabetic'
    context.textAlign = 'center'
    const shadow = scale * 2
    context.fillStyle = 'rgb(63,63,63)'
    context.fillText(text, x + shadow, y + shadow)
    context.fillStyle = 'rgb(255,255,255)'
    context.fillText(text, x, y)
  }

  const selectionWindow: SelectionWindow = {
    isOpen: false,
    open(): void {
      hasSelection = false
      selectionWindow.redraw()
      previewWindow.style.display = 'block'
      previewWindow.addEventListener('mousemove', this.mousemove, false)
      document.addEventListener('mousedown', this.select, false)
      document.exitPointerLock()
      selectionWindow.isOpen = true
    },
    close(): void {
      previewWindow.style.display = 'none'
      previewWindow.removeEventListener('mousemove', this.mousemove)
      document.removeEventListener('mousedown', this.select)
      const container = document.getElementById('noa-container')
      if (container != null) {
        container.requestPointerLock()
      }
      selectionWindow.isOpen = false
    },
    mousemove(event: MouseEvent): void {
      let element = event.target as OffsetElement | null
      let offsetX = 0
      let offsetY = 0
      while (element && !isNaN(element.offsetLeft) && !isNaN(element.offsetTop)) {
        offsetX += element.offsetLeft - element.scrollLeft
        offsetY += element.offsetTop - element.scrollTop
        element = element.offsetParent
      }
      const x = event.clientX - offsetX
      const y = event.clientY - offsetY
      const column = Math.floor((x + scale * 8) / (scale * 50)) - 1
      const row = Math.floor((y + scale * 32) / (scale * 50)) - 2
      if (column < 0 || column > 7 || row < 0 || row > 3) {
        if (hasSelection) {
          hasSelection = false
          current.x = null
          current.y = null
          selectionWindow.redraw()
        }
      } else {
        previous.x = current.x
        previous.y = current.y
        hasSelection = true
        current.x = column
        current.y = row
        if (current.x != previous.x || current.y != previous.y) {
          selectionWindow.redraw()
        }
      }
    },
    select(_event: MouseEvent): void {
      selectionWindow.close()
      if (hasSelection) {
        const index = (current.y as number) * 8 + (current.x as number)
        blockInventory.swap(previewIds[index])
      }
    },
    redraw(): void {
      context.clearRect(0, 0, scale * 480, scale * 300)
      context.fillStyle = 'rgba(0,0,0,0.6)'
      context.fillRect(0, 0, scale * 480, scale * 300)
      drawTitle('Select block', scale * 480 * 0.5, scale * 40)
      const baseX = scale * 48
      const baseY = scale * 82
      let selectedIndex: number | null = null
      if (hasSelection) {
        context.fillStyle = 'rgba(255,255,255,0.6)'
        const x = (current.x as number) * (scale * 50) + baseX - scale * 10
        const y = (current.y as number) * (scale * 50) + baseY - scale * 10
        context.fillRect(x, y, scale * 52, scale * 52)
        selectedIndex = (current.y as number) * 8 + (current.x as number)
      }
      let column = 0
      let row = 0
      for (let i = 0; i < previewIds.length; i++) {
        const image = previews[i]
        let size = 32
        let offset = 0
        if (i == selectedIndex) {
          size = 52
          offset = 10
        }
        const x = column * (scale * 50) + baseX - offset * scale
        const y = row * (scale * 50) + baseY - offset * scale
        context.drawImage(image, x, y, size * scale, size * scale)
        if (++column >= 8) {
          ++row
          column = 0
        }
      }
    },
    resize(): void {
      const oldScale = scale
      scale = 2
      if (window.innerHeight < 900) {
        scale = 1
      }
      if (scale != oldScale) {
        canvas.width = scale * 480
        canvas.height = scale * 300
        previewWindow.style.width = scale * 480 + 'px'
        previewWindow.style.height = scale * 300 + 'px'
        context.imageSmoothingEnabled = false
        selectionWindow.redraw()
      }
    },
  }

  selectionWindow.close()
  selectionWindow.resize()
  return selectionWindow
}
