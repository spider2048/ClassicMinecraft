import AABB from 'aabb-3d'

const prototype = AABB.prototype as {
  base: number[]
  max: number[]
  vec: number[]
  setPosition?: (position: number[]) => unknown
}

if (prototype.setPosition === undefined) {
  prototype.setPosition = function (position: number[]): unknown {
    for (let axis = 0; axis < 3; axis++) {
      this.base[axis] = position[axis]
      this.max[axis] = position[axis] + this.vec[axis]
    }
    return this
  }
}
