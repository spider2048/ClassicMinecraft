module.exports = r;
var n = require("./gl-matrix-vec3.js");
function r(e, t) {
  if (!(this instanceof r)) {
    return new r(e, t);
  }
  var i = n.create();
  n.add(i, e, t);
  this.base = n.min(n.create(), e, i);
  this.vec = n.clone(t);
  this.max = n.max(n.create(), e, i);
  this.mag = n.length(this.vec);
}
var o = r.prototype;
o.width = function () {
  return this.vec[0];
};
o.height = function () {
  return this.vec[1];
};
o.depth = function () {
  return this.vec[2];
};
o.x0 = function () {
  return this.base[0];
};
o.y0 = function () {
  return this.base[1];
};
o.z0 = function () {
  return this.base[2];
};
o.x1 = function () {
  return this.max[0];
};
o.y1 = function () {
  return this.max[1];
};
o.z1 = function () {
  return this.max[2];
};
o.translate = function (e) {
  n.add(this.max, this.max, e);
  n.add(this.base, this.base, e);
  return this;
};
o.setPosition = function (e) {
  n.add(this.max, e, this.vec);
  n.copy(this.base, e);
  return this;
};
o.expand = function (e) {
  var t = n.create();
  var i = n.create();
  n.max(t, e.max, this.max);
  n.min(i, e.base, this.base);
  n.subtract(t, t, i);
  return new r(i, t);
};
o.intersects = function (e) {
  return !(e.base[0] > this.max[0]) && !(e.base[1] > this.max[1]) && !(e.base[2] > this.max[2]) && !(e.max[0] < this.base[0]) && !(e.max[1] < this.base[1]) && !(e.max[2] < this.base[2]);
};
o.touches = function (e) {
  var t = this.union(e);
  return t !== null && (t.width() == 0 || t.height() == 0 || t.depth() == 0);
};
o.union = function (e) {
  if (!this.intersects(e)) {
    return null;
  }
  var t = Math.max(e.base[0], this.base[0]);
  var i = Math.max(e.base[1], this.base[1]);
  var n = Math.max(e.base[2], this.base[2]);
  return new r([t, i, n], [Math.min(e.max[0], this.max[0]) - t, Math.min(e.max[1], this.max[1]) - i, Math.min(e.max[2], this.max[2]) - n]);
};