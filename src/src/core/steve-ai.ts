import type { Noa } from 'noa-engine'

export interface SteveAI {
  name: 'steveAI'
  state: {
    id: number | null
    lastJump: number
    stand_frame: string
    jump_frame: string
    direction: number
    lifetime: number
    starttime: number
    shouldRemove: boolean
  }
  remove(): void
  tick(delta: number): void
}

interface EntityNames {
  mesh: string
  position: string
  physics: string
}

interface EntityRemoval {
  removeComponent(id: number | null, component: string): void
  names: EntityNames
}

interface PhysicsBody {
  resting: number[]
  velocity: number[]
  applyForce(force: [number, number, number]): void
  applyImpulse(impulse: [number, number, number]): void
}

interface MeshData {
  mesh: {
    animate(delta: number): void
    rotation: {
      y: number
    }
  }
}

interface EntityQueries {
  getPhysicsBody(id: number | null): PhysicsBody
  getMeshData(id: number | null): MeshData
}

export default function createSteveAI(engine: Noa): SteveAI {
  return {
    name: 'steveAI',
    state: {
      id: null,
      lastJump: 0.1,
      stand_frame: '',
      jump_frame: '',
      direction: Math.random() * Math.PI * 2,
      lifetime: 60000,
      starttime: performance.now(),
      shouldRemove: false,
    },
    remove: function (): void {
      const entities = engine.entities as unknown as EntityRemoval
      entities.removeComponent(this.state.id, entities.names.mesh)
      entities.removeComponent(this.state.id, entities.names.position)
      entities.removeComponent(this.state.id, entities.names.physics)
    },
    tick: function (delta: number): void {
      const i = performance.now()
      const n = this.state.id
      if (i > this.state.starttime + this.state.lifetime) {
        this.state.shouldRemove = true
      } else {
        const entities = engine.entities as unknown as EntityQueries
        const r = entities.getPhysicsBody(n)
        const o = r.resting[1] < 0
        if (o) {
          this.state.stand_frame
        } else {
          this.state.jump_frame
        }
        const a = entities.getMeshData(n).mesh
        this.state.direction += Math.sin(i * 0.000001) * (Math.random() - 0.5)
        const s = Math.sin(this.state.direction) * 3
        const c = Math.cos(this.state.direction) * 3
        r.applyForce([s, 0, c])
        a.animate(delta)
        Math.atan2(r.velocity[0], r.velocity[2])
        a.rotation.y = this.state.direction
        if (i > this.state.lastJump + 500 && o && Math.random() < 0.05) {
          r.applyImpulse([0, 7, 0])
          this.state.lastJump = i
        }
      }
    },
  }
}
