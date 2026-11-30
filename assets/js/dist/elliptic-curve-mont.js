var n = require("./elliptic-curve.js");
var r = require("./bn.js");
var o = require("./inherits.js");
var a = n.base;
var s = require("./elliptic.js").utils;
function c(e) {
  a.call(this, "mont", e);
  this.a = new r(e.a, 16).toRed(this.red);
  this.b = new r(e.b, 16).toRed(this.red);
  this.i4 = new r(4).toRed(this.red).redInvm();
  this.two = new r(2).toRed(this.red);
  this.a24 = this.i4.redMul(this.a.redAdd(this.two));
}
function u(e, t, i) {
  a.BasePoint.call(this, e, "projective");
  if (t === null && i === null) {
    this.x = this.curve.one;
    this.z = this.curve.zero;
  } else {
    this.x = new r(t, 16);
    this.z = new r(i, 16);
    if (!this.x.red) {
      this.x = this.x.toRed(this.curve.red);
    }
    if (!this.z.red) {
      this.z = this.z.toRed(this.curve.red);
    }
  }
}
o(c, a);
module.exports = c;
c.prototype.validate = function (e) {
  var t = e.normalize().x;
  var i = t.redSqr();
  var n = i.redMul(t).redAdd(i.redMul(this.a)).redAdd(t);
  return n.redSqrt().redSqr().cmp(n) === 0;
};
o(u, a.BasePoint);
c.prototype.decodePoint = function (e, t) {
  return this.point(s.toArray(e, t), 1);
};
c.prototype.point = function (e, t) {
  return new u(this, e, t);
};
c.prototype.pointFromJSON = function (e) {
  return u.fromJSON(this, e);
};
u.prototype.precompute = function () {};
u.prototype._encode = function () {
  return this.getX().toArray("be", this.curve.p.byteLength());
};
u.fromJSON = function (e, t) {
  return new u(e, t[0], t[1] || e.one);
};
u.prototype.inspect = function () {
  if (this.isInfinity()) {
    return "<EC Point Infinity>";
  } else {
    return "<EC Point x: " + this.x.fromRed().toString(16, 2) + " z: " + this.z.fromRed().toString(16, 2) + ">";
  }
};
u.prototype.isInfinity = function () {
  return this.z.cmpn(0) === 0;
};
u.prototype.dbl = function () {
  var e = this.x.redAdd(this.z).redSqr();
  var t = this.x.redSub(this.z).redSqr();
  var i = e.redSub(t);
  var n = e.redMul(t);
  var r = i.redMul(t.redAdd(this.curve.a24.redMul(i)));
  return this.curve.point(n, r);
};
u.prototype.add = function () {
  throw new Error("Not supported on Montgomery curve");
};
u.prototype.diffAdd = function (e, t) {
  var i = this.x.redAdd(this.z);
  var n = this.x.redSub(this.z);
  var r = e.x.redAdd(e.z);
  var o = e.x.redSub(e.z).redMul(i);
  var a = r.redMul(n);
  var s = t.z.redMul(o.redAdd(a).redSqr());
  var c = t.x.redMul(o.redISub(a).redSqr());
  return this.curve.point(s, c);
};
u.prototype.mul = function (e) {
  for (var t = e.clone(), i = this, n = this.curve.point(null, null), r = []; t.cmpn(0) !== 0; t.iushrn(1)) {
    r.push(t.andln(1));
  }
  for (var o = r.length - 1; o >= 0; o--) {
    if (r[o] === 0) {
      i = i.diffAdd(n, this);
      n = n.dbl();
    } else {
      n = i.diffAdd(n, this);
      i = i.dbl();
    }
  }
  return n;
};
u.prototype.mulAdd = function () {
  throw new Error("Not supported on Montgomery curve");
};
u.prototype.jumlAdd = function () {
  throw new Error("Not supported on Montgomery curve");
};
u.prototype.eq = function (e) {
  return this.getX().cmp(e.getX()) === 0;
};
u.prototype.normalize = function () {
  this.x = this.x.redMul(this.z.redInvm());
  this.z = this.curve.one;
  return this;
};
u.prototype.getX = function () {
  this.normalize();
  return this.x.fromRed();
};