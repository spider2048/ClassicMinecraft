import * as Babylon from 'babylonjs'
import type { Noa } from 'noa-engine'

export interface WaterTexture {
  texture: Babylon.DynamicTexture
  tick(): void
  redraw(): void
  update(): void
}

interface WaterRendering {
  _scene: Babylon.Scene
}

interface WaterEngine {
  rendering: WaterRendering
  waterTexture: Babylon.DynamicTexture | null
  on(event: 'tick', listener: () => void): void
}

type DynamicTextureFactory = new (
  name: string,
  options: { width: number; height: number },
  scene: Babylon.Scene,
) => Babylon.DynamicTexture

const createDynamicTexture = Babylon.DynamicTexture as unknown as DynamicTextureFactory

export default function createWaterTextureModule(engine: Noa): WaterTexture {
  return (function (noa: Noa): WaterTexture {
    let waves = new Float32Array(256)
    let nextWaves = new Float32Array(256)
    const retainedWaves = new Float32Array(256)
    const waveImpulses = new Float32Array(256)
    const imageData = new Uint8ClampedArray(1024)
    const game = noa as unknown as WaterEngine
    const texture = new createDynamicTexture('waterTexture', { width: 16, height: 16 }, game.rendering._scene)
    texture.hasAlpha = true
    texture.anisotropicFilteringLevel = 1
    texture.updateSamplingMode(Babylon.Texture.NEAREST_SAMPLINGMODE)
    texture.wrapU = 1
    texture.wrapV = 1
    const context = texture.getContext()
    const image = new ImageData(imageData, 16, 16)
    let tickCount = 0
    game.on('tick', () => {
      if (++tickCount % 2 !== 0) {
        waterTexture.redraw()
      }
    })
    const waterTexture: WaterTexture = {
      texture,
      tick(): void {},
      redraw(): void {
        waterTexture.update()
        context.clearRect(0, 0, 16, 16)
        context.putImageData(image, 0, 0)
        texture.update()
      },
      update(): void {
        for (let row = 0; row < 16; row++) {
          for (let column = 0; column < 16; column++) {
            let sum = 0
            for (let neighbor = row - 1; neighbor <= row + 1; neighbor++) {
              const neighborRow = neighbor & 15
              const neighborColumn = column & 15
              sum += waves[neighborRow + neighborColumn * 16]
            }
            nextWaves[row + column * 16] = sum / 3.3 + retainedWaves[row + column * 16] * 0.8
          }
        }
        for (let row = 0; row < 16; row++) {
          for (let column = 0; column < 16; column++) {
            retainedWaves[row + column * 16] += waveImpulses[row + column * 16] * 0.05
            if (retainedWaves[row + column * 16] < 0) {
              retainedWaves[row + column * 16] = 0
            }
            waveImpulses[row + column * 16] -= 0.1
            if (Math.random() < 0.05) {
              waveImpulses[row + column * 16] = 0.5
            }
          }
        }
        const previousWaves = nextWaves
        nextWaves = waves
        waves = previousWaves
        for (let index = 0; index < 256; index++) {
          let value = waves[index]
          if (value > 1) {
            value = 1
          }
          if (value < 0) {
            value = 0
          }
          const d = value * value
          const red = 32 + d * 32
          const green = 50 + d * 64
          const alpha = 196 + d * 50
          imageData[index * 4 + 0] = red
          imageData[index * 4 + 1] = green
          imageData[index * 4 + 2] = 255
          imageData[index * 4 + 3] = alpha
        }
      },
    }
    game.waterTexture = texture
    return waterTexture
  })(engine)
}
