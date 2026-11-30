import type { Noa } from 'noa-engine'
import createSteveMeshModule from './game-module-195.ts'
import createSteveAI, { type SteveAI } from './game-module-511.ts'

interface EntityManager {
  add(
    position: [number, number, number],
    width: number,
    height: number,
    mesh: ReturnType<typeof createSteveMeshModule>,
    up: [number, number, number],
    collision: boolean,
    collisionResponse: boolean,
  ): number
  getPhysicsBody(entityId: number): unknown
}

interface PhysicsBodyTweaks {
  friction: number
  gravityMultiplier: number
}

export type Steve = SteveAI

export default function createSteveModule(engine: Noa, x: number, y: number, z: number): Steve {
  const entities = engine.entities as unknown as EntityManager
  const mesh = createSteveMeshModule(engine)
  const entityId = entities.add([x, y, z], 0.8, 1.8, mesh, [0, 1, 0], true, false)
  const physicsBody = entities.getPhysicsBody(entityId) as PhysicsBodyTweaks
  physicsBody.friction = 1
  physicsBody.gravityMultiplier = 2
  const ai = createSteveAI(engine)
  ai.state.id = entityId
  return ai
}
