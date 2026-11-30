var n = require("./elliptic-curve.js");
var r = require("./elliptic.js");
var o = require("./bn.js");
var a = require("./inherits.js");
var s = n.base;
var c = r.utils.assert;
function u(e) {
  this.twisted = (e.a | 0) != 1;
  this.mOneA = this.twisted && (e.a | 0) == -1;
  this.extended = this.mOneA;
  s.call(this, "edwards", e);
  this.a = new o(e.a, 16).umod(this.red.m);
  this.a = this.a.toRed(this.red);
  this.c = new o(e.c, 16).toRed(this.red);
  this.c2 = this.c.redSqr();
  this.d = new o(e.d, 16).toRed(this.red);
  this.dd = this.d.redAdd(this.d);
  c(!this.twisted || this.c.fromRed().cmpn(1) === 0);
  this.oneC = (e.c | 0) == 1;
}
function l(e, t, i, n, r) {
  s.BasePoint.call(this, e, "projective");
  if (t === null && i === null && n === null) {
    this.x = this.curve.zero;
    this.y = this.curve.one;
    this.z = this.curve.one;
    this.t = this.curve.zero;
    this.zOne = true;
  } else {
    this.x = new o(t, 16);
    this.y = new o(i, 16);
    this.z = n ? new o(n, 16) : this.curve.one;
    this.t = r && new o(r, 16);
    if (!this.x.red) {
      this.x = this.x.toRed(this.curve.red);
    }
    if (!this.y.red) {
      this.y = this.y.toRed(this.curve.red);
    }
    if (!this.z.red) {
      this.z = this.z.toRed(this.curve.red);
    }
    if (this.t && !this.t.red) {
      this.t = this.t.toRed(this.curve.red);
    }
    this.zOne = this.z === this.curve.one;
    if (this.curve.extended && !this.t) {
      this.t = this.x.redMul(this.y);
      if (!this.zOne) {
        this.t = this.t.redMul(this.z.redInvm());
      }
    }
  }
}
a(u, s);
module.exports = u;
u.prototype._mulA = function (e) {
  if (this.mOneA) {
    return e.redNeg();
  } else {
    return this.a.redMul(e);
  }
};
u.prototype._mulC = function (e) {
  if (this.oneC) {
    return e;
  } else {
    return this.c.redMul(e);
  }
};
u.prototype.jpoint = function (e, t, i, n) {
  return this.point(e, t, i, n);
};
u.prototype.pointFromX = function (e, t) {
  if (!(e = new o(e, 16)).red) {
    e = e.toRed(this.red);
  }
  var i = e.redSqr();
  var n = this.c2.redSub(this.a.redMul(i));
  var r = this.one.redSub(this.c2.redMul(this.d).redMul(i));
  var a = n.redMul(r.redInvm());
  var s = a.redSqrt();
  if (s.redSqr().redSub(a).cmp(this.zero) !== 0) {
    throw new Error("invalid point");
  }
  var c = s.fromRed().isOdd();
  if (t && !c || !t && c) {
    s = s.redNeg();
  }
  return this.point(e, s);
};
u.prototype.pointFromY = function (e, t) {
  if (!(e = new o(e, 16)).red) {
    e = e.toRed(this.red);
  }
  var i = e.redSqr();
  var n = i.redSub(this.c2);
  var r = i.redMul(this.d).redMul(this.c2).redSub(this.a);
  var a = n.redMul(r.redInvm());
  if (a.cmp(this.zero) === 0) {
    if (t) {
      throw new Error("invalid point");
    }
    return this.point(this.zero, e);
  }
  var s = a.redSqrt();
  if (s.redSqr().redSub(a).cmp(this.zero) !== 0) {
    throw new Error("invalid point");
  }
  if (s.fromRed().isOdd() !== t) {
    s = s.redNeg();
  }
  return this.point(s, e);
};
u.prototype.validate = function (e) {
  if (e.isInfinity()) {
    return true;
  }
  e.normalize();
  var t = e.x.redSqr();
  var i = e.y.redSqr();
  var n = t.redMul(this.a).redAdd(i);
  var r = this.c2.redMul(this.one.redAdd(this.d.redMul(t).redMul(i)));
  return n.cmp(r) === 0;
};
a(l, s.BasePoint);
u.prototype.pointFromJSON = function (e) {
  return l.fromJSON(this, e);
};
u.prototype.point = function (e, t, i, n) {
  return new l(this, e, t, i, n);
};
l.fromJSON = function (e, t) {
  return new l(e, t[0], t[1], t[2]);
};
l.prototype.inspect = function () {
  if (this.isInfinity()) {
    return "<EC Point Infinity>";
  } else {
    return "<EC Point x: " + this.x.fromRed().toString(16, 2) + " y: " + this.y.fromRed().toString(16, 2) + " z: " + this.z.fromRed().toString(16, 2) + ">";
  }
};
l.prototype.isInfinity = function () {
  return this.x.cmpn(0) === 0 && (this.y.cmp(this.z) === 0 || this.zOne && this.y.cmp(this.curve.c) === 0);
};
l.prototype._extDbl = function () {
  var e = this.x.redSqr();
  var t = this.y.redSqr();
  var i = this.z.redSqr();
  i = i.redIAdd(i);
  var n = this.curve._mulA(e);
  var r = this.x.redAdd(this.y).redSqr().redISub(e).redISub(t);
  var o = n.redAdd(t);
  var a = o.redSub(i);
  var s = n.redSub(t);
  var c = r.redMul(a);
  var u = o.redMul(s);
  var l = r.redMul(s);
  var h = a.redMul(o);
  return this.curve.point(c, u, h, l);
};
l.prototype._projDbl = function () {
  var e;
  var t;
  var i;
  var n = this.x.redAdd(this.y).redSqr();
  var r = this.x.redSqr();
  var o = this.y.redSqr();
  if (this.curve.twisted) {
    var a = (u = this.curve._mulA(r)).redAdd(o);
    if (this.zOne) {
      e = n.redSub(r).redSub(o).redMul(a.redSub(this.curve.two));
      t = a.redMul(u.redSub(o));
      i = a.redSqr().redSub(a).redSub(a);
    } else {
      var s = this.z.redSqr();
      var c = a.redSub(s).redISub(s);
      e = n.redSub(r).redISub(o).redMul(c);
      t = a.redMul(u.redSub(o));
      i = a.redMul(c);
    }
  } else {
    var u = r.redAdd(o);
    s = this.curve._mulC(this.z).redSqr();
    c = u.redSub(s).redSub(s);
    e = this.curve._mulC(n.redISub(u)).redMul(c);
    t = this.curve._mulC(u).redMul(r.redISub(o));
    i = u.redMul(c);
  }
  return this.curve.point(e, t, i);
};
l.prototype.dbl = function () {
  if (this.isInfinity()) {
    return this;
  } else if (this.curve.extended) {
    return this._extDbl();
  } else {
    return this._projDbl();
  }
};
l.prototype._extAdd = function (e) {
  var t = this.y.redSub(this.x).redMul(e.y.redSub(e.x));
  var i = this.y.redAdd(this.x).redMul(e.y.redAdd(e.x));
  var n = this.t.redMul(this.curve.dd).redMul(e.t);
  var r = this.z.redMul(e.z.redAdd(e.z));
  var o = i.redSub(t);
  var a = r.redSub(n);
  var s = r.redAdd(n);
  var c = i.redAdd(t);
  var u = o.redMul(a);
  var l = s.redMul(c);
  var h = o.redMul(c);
  var f = a.redMul(s);
  return this.curve.point(u, l, f, h);
};
l.prototype._projAdd = function (e) {
  var t;
  var i;
  var n = this.z.redMul(e.z);
  var r = n.redSqr();
  var o = this.x.redMul(e.x);
  var a = this.y.redMul(e.y);
  var s = this.curve.d.redMul(o).redMul(a);
  var c = r.redSub(s);
  var u = r.redAdd(s);
  var l = this.x.redAdd(this.y).redMul(e.x.redAdd(e.y)).redISub(o).redISub(a);
  var h = n.redMul(c).redMul(l);
  if (this.curve.twisted) {
    t = n.redMul(u).redMul(a.redSub(this.curve._mulA(o)));
    i = c.redMul(u);
  } else {
    t = n.redMul(u).redMul(a.redSub(o));
    i = this.curve._mulC(c).redMul(u);
  }
  return this.curve.point(h, t, i);
};
l.prototype.add = function (e) {
  if (this.isInfinity()) {
    return e;
  } else if (e.isInfinity()) {
    return this;
  } else if (this.curve.extended) {
    return this._extAdd(e);
  } else {
    return this._projAdd(e);
  }
};
l.prototype.mul = function (e) {
  if (this._hasDoubles(e)) {
    return this.curve._fixedNafMul(this, e);
  } else {
    return this.curve._wnafMul(this, e);
  }
};
l.prototype.mulAdd = function (e, t, i) {
  return this.curve._wnafMulAdd(1, [this, t], [e, i], 2, false);
};
l.prototype.jmulAdd = function (e, t, i) {
  return this.curve._wnafMulAdd(1, [this, t], [e, i], 2, true);
};
l.prototype.normalize = function () {
  if (this.zOne) {
    return this;
  }
  var e = this.z.redInvm();
  this.x = this.x.redMul(e);
  this.y = this.y.redMul(e);
  this.t &&= this.t.redMul(e);
  this.z = this.curve.one;
  this.zOne = true;
  return this;
};
l.prototype.neg = function () {
  return this.curve.point(this.x.redNeg(), this.y, this.z, this.t && this.t.redNeg());
};
l.prototype.getX = function () {
  this.normalize();
  return this.x.fromRed();
};
l.prototype.getY = function () {
  this.normalize();
  return this.y.fromRed();
};
l.prototype.eq = function (e) {
  return this === e || this.getX().cmp(e.getX()) === 0 && this.getY().cmp(e.getY()) === 0;
};
l.prototype.eqXToP = function (e) {
  var t = e.toRed(this.curve.red).redMul(this.z);
  if (this.x.cmp(t) === 0) {
    return true;
  }
  var i = e.clone();
  var n = this.curve.redN.redMul(this.z);
  while (true) {
    i.iadd(this.curve.n);
    if (i.cmp(this.curve.p) >= 0) {
      return false;
    }
    t.redIAdd(n);
    if (this.x.cmp(t) === 0) {
      return true;
    }
  }
};
l.prototype.toP = l.prototype.normalize;
l.prototype.mixedAdd = l.prototype.add;