import type { Noa } from 'noa-engine'

export interface HotbarInventory {
  currentId: number
  setIndex(index: number): void
  swap(blockId: number, slot?: number): void
  checkExistingSwap(blockId: number, oldBlockId: number, slot: number): void
  pick(blockId: number): void
  redraw(): void
  resize(): void
}

interface FreeNoa {
  inputs: {
    state: {
      scrolly: number
      [key: string]: unknown
    }
  }
}

export default function createInventoryModule(e: Noa): HotbarInventory {
  let currentIndex = 0
  const slots = [2, 3, 4, 9, 11, 12, 13, 14, 15]
  let scale = 3
  const canvas = document.createElement('canvas') as HTMLCanvasElement
  canvas.width = scale * 184
  canvas.height = scale * 24
  const context = canvas.getContext('2d') as CanvasRenderingContext2D
  context.imageSmoothingEnabled = false
  const hotbarElement = document.getElementById('hotbar') as HTMLElement
  hotbarElement.appendChild(canvas)
  hotbarElement.style.width = scale * 184 + 'px'
  hotbarElement.style.marginLeft = scale * -184 * 0.5 + 'px'

  let loadedCount = 0
  let expectedCount = 0
  function onImageLoad(): void {
    if (++loadedCount >= expectedCount) {
      inventory.redraw()
    }
  }

  const backgroundImage = new Image()
  backgroundImage.onload = onImageLoad
  backgroundImage.src = 'assets/textures/hotbar_bg.png'
  const selectionImage = new Image()
  selectionImage.onload = onImageLoad
  selectionImage.src = 'assets/textures/hotbar_selection.png'

  const previewIds = [2, 9, 3, 4, 13, 14, 8, 6, 5, 16, 15, 11, 12, 23, 22, 21, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39]
  const previews: HTMLImageElement[] = []
  expectedCount = previewIds.length + 2
  for (let p = 0; p < previewIds.length; p++) {
    const image = new Image()
    image.onload = onImageLoad
    image.src = 'assets/textures/previews/' + previewIds[p] + '.png'
    previews[previewIds[p]] = image
  }

  e.on('tick', (): void => {
    const noa = (globalThis as unknown as { noa: FreeNoa }).noa
    const scroll = noa.inputs.state.scrolly
    if (!(Math.abs(scroll) < 200)) {
      noa.inputs.state.scrolly = 0
      const direction = scroll > 0 ? -1 : 1
      let next = currentIndex - direction
      if (next < 0) {
        next = 8
      }
      if (next > 8) {
        next = 0
      }
      currentIndex = next
      inventory.redraw()
      inventory.currentId = slots[currentIndex]
      e.emit('setPreviewBlock', inventory.currentId)
    }
  })

  const inventory: HotbarInventory = {
    currentId: slots[currentIndex],
    setIndex(index: number): void {
      if (!(index < 0) && !(index > 8)) {
        currentIndex = index
        this.currentId = slots[currentIndex]
        this.redraw()
      }
    },
    swap(blockId: number, slot?: number): void {
      const target = slot || currentIndex
      if (slot == null) {
        this.checkExistingSwap(blockId, slots[target], target)
      }
      slots[target] = blockId
      if (slot == null) {
        this.currentId = slots[currentIndex]
        e.emit('setPreviewBlock', blockId)
      }
      this.redraw()
    },
    checkExistingSwap(blockId: number, oldBlockId: number, slot: number): void {
      for (let r = 0; r < slots.length; r++) {
        if (r != slot) {
          const existing = slots[r]
          if (existing == blockId) {
            this.swap(oldBlockId, r)
            break
          }
        }
      }
    },
    pick(blockId: number): void {
      let found = false
      for (let n = 0; n < slots.length; n++) {
        const existing = slots[n]
        if (existing == blockId) {
          this.setIndex(n)
          found = true
          break
        }
      }
      if (found) {
        this.redraw()
      } else {
        this.swap(blockId)
      }
    },
    redraw(): void {
      context.clearRect(0, 0, scale * 184, scale * 24)
      context.drawImage(backgroundImage, scale * 1, scale * 1, scale * 182, scale * 22)
      for (let e = 0; e < slots.length; e++) {
        const image = previews[slots[e]]
        const x = e * (scale * 20) + scale * 4
        context.drawImage(image, x, scale * 4, scale * 16, scale * 16)
      }
      const selectionX = currentIndex * (scale * 20)
      context.drawImage(selectionImage, selectionX, 0, scale * 24, scale * 24)
    },
    resize(): void {
      const oldScale = scale
      scale = 3
      if (window.innerHeight < 600) {
        scale = 2
      }
      if (scale != oldScale) {
        canvas.width = scale * 184
        canvas.height = scale * 24
        hotbarElement.style.width = scale * 184 + 'px'
        hotbarElement.style.marginLeft = scale * -184 * 0.5 + 'px'
        context.imageSmoothingEnabled = false
        inventory.redraw()
      }
    },
  }

  inventory.resize()
  return inventory
}
