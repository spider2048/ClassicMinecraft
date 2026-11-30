var n = require("./aabb-3d-2.js");
var r = require("./gl-matrix-vec3.js");
function o(e, t, i, o, a, s, c) {
  this.aabb = new n(e.base, e.vec);
  this.mass = t;
  this.friction = i;
  this.restitution = o;
  this.gravityMultiplier = a;
  this.onCollide = s;
  this.autoStep = !!c;
  this.onStep = null;
  this.velocity = r.create();
  this.resting = [false, false, false];
  this.inFluid = false;
  this._forces = r.create();
  this._impulses = r.create();
  this._sleepFrameCount = 10;
}
module.exports = o;
o.prototype.setPosition = function (e) {
  r.subtract(e, e, this.aabb.base);
  this.aabb.translate(e);
  this._markActive();
};
o.prototype.getPosition = function () {
  return r.clone(this.aabb.base);
};
o.prototype.applyForce = function (e) {
  r.add(this._forces, this._forces, e);
  this._markActive();
};
o.prototype.applyImpulse = function (e) {
  r.add(this._impulses, this._impulses, e);
  this._markActive();
};
o.prototype._markActive = function () {
  this._sleepFrameCount = 10;
};
o.prototype.atRestX = function () {
  return this.resting[0];
};
o.prototype.atRestY = function () {
  return this.resting[1];
};
o.prototype.atRestZ = function () {
  return this.resting[2];
};