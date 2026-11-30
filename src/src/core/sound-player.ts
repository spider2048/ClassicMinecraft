// @ts-expect-error howler 2.0.15 ships no type declarations; the constructor is cast below.
import { Howl } from 'howler'

interface HowlInstance {
  play(): number
  volume(volume: number, id?: number): unknown
  rate(rate: number, id?: number): unknown
  on(event: string, callback: () => void): unknown
}

type HowlConstructor = new (options: { src: string[] }) => HowlInstance

const HowlSound = Howl as HowlConstructor

export type SoundMaterial = 'grass' | 'cloth' | 'gravel' | 'stone' | 'metal' | 'wood'

interface SoundMaterialConfig {
  file: string
  volume: number
  pitch: number
}

export interface SoundPlayer {
  musicOn: boolean
  soundOn: boolean
  startMusic(): void
  setMusicVolume(volume: number): void
  play(material: SoundMaterial, volume: number, pitch: number): void
}

export default function createSoundPlayerModule(): SoundPlayer {
  return (function (): SoundPlayer {
    const basePath = 'assets/sounds/'
    const soundFiles = [
      'grass1', 'grass2', 'grass3', 'grass4',
      'gravel1', 'gravel2', 'gravel3', 'gravel4',
      'stone1', 'stone2', 'stone3', 'stone4',
      'wood1', 'wood2', 'wood3', 'wood4',
      'calm1', 'calm2', 'calm3',
    ]
    let music: HowlInstance | null = null
    const materialConfig: Record<SoundMaterial, SoundMaterialConfig> = {
      grass: { file: 'grass', volume: 0.6, pitch: 1 },
      cloth: { file: 'grass', volume: 0.7, pitch: 1.2 },
      gravel: { file: 'gravel', volume: 1, pitch: 1 },
      stone: { file: 'stone', volume: 1, pitch: 1 },
      metal: { file: 'stone', volume: 1, pitch: 2 },
      wood: { file: 'wood', volume: 1, pitch: 1 },
    }
    const sounds: Record<string, HowlInstance> = {}
    for (let index = 0; index < soundFiles.length; index++) {
      const sound = new HowlSound({
        src: [basePath + soundFiles[index] + '.mp3', basePath + soundFiles[index] + '.ogg'],
      })
      sounds[soundFiles[index]] = sound
    }

    let firstMusicStarted = false
    const player: SoundPlayer = {
      musicOn: true,
      soundOn: true,
      startMusic(): void {
        let delay = 300000 + Math.random() * 900000
        if (!firstMusicStarted) {
          delay = Math.random() * 60000
        }
        firstMusicStarted = true
        setTimeout(function (): void {
          const track = Math.floor(Math.random() * 3) + 1
          const id = (music = sounds['calm' + track]).play()
          let volume = 1
          if (!player.musicOn) {
            volume = 0
          }
          music!.volume(volume, id)
          music!.on('end', function (): void {
            player.startMusic()
          })
        }, delay)
      },
      setMusicVolume(volume: number): void {
        if (music != null) {
          music.volume(volume)
        }
      },
      play(material: SoundMaterial, volume: number, pitch: number): void {
        if (player.soundOn) {
          const variation = Math.floor(Math.random() * 4) + 1
          const config = materialConfig[material]
          const sound = sounds[config.file + variation]
          const id = sound.play()
          const soundVolume = volume / (Math.random() * 0.4 + 1) * 0.5
          sound.volume(soundVolume, id)
          const soundRate = pitch / (Math.random() * 0.2 + 0.9)
          sound.rate(soundRate, id)
        }
      },
    }
    player.startMusic()
    return player
  })()
}
