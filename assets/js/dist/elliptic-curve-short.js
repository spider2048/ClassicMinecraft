var n = require("./elliptic-curve.js");
var r = require("./elliptic.js");
var o = require("./bn.js");
var a = require("./inherits.js");
var s = n.base;
var c = r.utils.assert;
function u(e) {
  s.call(this, "short", e);
  this.a = new o(e.a, 16).toRed(this.red);
  this.b = new o(e.b, 16).toRed(this.red);
  this.tinv = this.two.redInvm();
  this.zeroA = this.a.fromRed().cmpn(0) === 0;
  this.threeA = this.a.fromRed().sub(this.p).cmpn(-3) === 0;
  this.endo = this._getEndomorphism(e);
  this._endoWnafT1 = new Array(4);
  this._endoWnafT2 = new Array(4);
}
function l(e, t, i, n) {
  s.BasePoint.call(this, e, "affine");
  if (t === null && i === null) {
    this.x = null;
    this.y = null;
    this.inf = true;
  } else {
    this.x = new o(t, 16);
    this.y = new o(i, 16);
    if (n) {
      this.x.forceRed(this.curve.red);
      this.y.forceRed(this.curve.red);
    }
    if (!this.x.red) {
      this.x = this.x.toRed(this.curve.red);
    }
    if (!this.y.red) {
      this.y = this.y.toRed(this.curve.red);
    }
    this.inf = false;
  }
}
function h(e, t, i, n) {
  s.BasePoint.call(this, e, "jacobian");
  if (t === null && i === null && n === null) {
    this.x = this.curve.one;
    this.y = this.curve.one;
    this.z = new o(0);
  } else {
    this.x = new o(t, 16);
    this.y = new o(i, 16);
    this.z = new o(n, 16);
  }
  if (!this.x.red) {
    this.x = this.x.toRed(this.curve.red);
  }
  if (!this.y.red) {
    this.y = this.y.toRed(this.curve.red);
  }
  if (!this.z.red) {
    this.z = this.z.toRed(this.curve.red);
  }
  this.zOne = this.z === this.curve.one;
}
a(u, s);
module.exports = u;
u.prototype._getEndomorphism = function (e) {
  if (this.zeroA && this.g && this.n && this.p.modn(3) === 1) {
    var t;
    var i;
    if (e.beta) {
      t = new o(e.beta, 16).toRed(this.red);
    } else {
      var n = this._getEndoRoots(this.p);
      t = (t = n[0].cmp(n[1]) < 0 ? n[0] : n[1]).toRed(this.red);
    }
    if (e.lambda) {
      i = new o(e.lambda, 16);
    } else {
      var r = this._getEndoRoots(this.n);
      if (this.g.mul(r[0]).x.cmp(this.g.x.redMul(t)) === 0) {
        i = r[0];
      } else {
        i = r[1];
        c(this.g.mul(i).x.cmp(this.g.x.redMul(t)) === 0);
      }
    }
    return {
      beta: t,
      lambda: i,
      basis: e.basis ? e.basis.map(function (e) {
        return {
          a: new o(e.a, 16),
          b: new o(e.b, 16)
        };
      }) : this._getEndoBasis(i)
    };
  }
};
u.prototype._getEndoRoots = function (e) {
  var t = e === this.p ? this.red : o.mont(e);
  var i = new o(2).toRed(t).redInvm();
  var n = i.redNeg();
  var r = new o(3).toRed(t).redNeg().redSqrt().redMul(i);
  return [n.redAdd(r).fromRed(), n.redSub(r).fromRed()];
};
u.prototype._getEndoBasis = function (e) {
  var t;
  var i;
  var n;
  var r;
  var a;
  var s;
  var c;
  var u;
  var l;
  var h = this.n.ushrn(Math.floor(this.n.bitLength() / 2));
  for (var f = e, d = this.n.clone(), p = new o(1), m = new o(0), g = new o(0), _ = new o(1), v = 0; f.cmpn(0) !== 0;) {
    var y = d.div(f);
    u = d.sub(y.mul(f));
    l = g.sub(y.mul(p));
    var b = _.sub(y.mul(m));
    if (!n && u.cmp(h) < 0) {
      t = c.neg();
      i = p;
      n = u.neg();
      r = l;
    } else if (n && ++v == 2) {
      break;
    }
    c = u;
    d = f;
    f = u;
    g = p;
    p = l;
    _ = m;
    m = b;
  }
  a = u.neg();
  s = l;
  var E = n.sqr().add(r.sqr());
  if (a.sqr().add(s.sqr()).cmp(E) >= 0) {
    a = t;
    s = i;
  }
  if (n.negative) {
    n = n.neg();
    r = r.neg();
  }
  if (a.negative) {
    a = a.neg();
    s = s.neg();
  }
  return [{
    a: n,
    b: r
  }, {
    a: a,
    b: s
  }];
};
u.prototype._endoSplit = function (e) {
  var t = this.endo.basis;
  var i = t[0];
  var n = t[1];
  var r = n.b.mul(e).divRound(this.n);
  var o = i.b.neg().mul(e).divRound(this.n);
  var a = r.mul(i.a);
  var s = o.mul(n.a);
  var c = r.mul(i.b);
  var u = o.mul(n.b);
  return {
    k1: e.sub(a).sub(s),
    k2: c.add(u).neg()
  };
};
u.prototype.pointFromX = function (e, t) {
  if (!(e = new o(e, 16)).red) {
    e = e.toRed(this.red);
  }
  var i = e.redSqr().redMul(e).redIAdd(e.redMul(this.a)).redIAdd(this.b);
  var n = i.redSqrt();
  if (n.redSqr().redSub(i).cmp(this.zero) !== 0) {
    throw new Error("invalid point");
  }
  var r = n.fromRed().isOdd();
  if (t && !r || !t && r) {
    n = n.redNeg();
  }
  return this.point(e, n);
};
u.prototype.validate = function (e) {
  if (e.inf) {
    return true;
  }
  var t = e.x;
  var i = e.y;
  var n = this.a.redMul(t);
  var r = t.redSqr().redMul(t).redIAdd(n).redIAdd(this.b);
  return i.redSqr().redISub(r).cmpn(0) === 0;
};
u.prototype._endoWnafMulAdd = function (e, t, i) {
  var n = this._endoWnafT1;
  var r = this._endoWnafT2;
  for (var o = 0; o < e.length; o++) {
    var a = this._endoSplit(t[o]);
    var s = e[o];
    var c = s._getBeta();
    if (a.k1.negative) {
      a.k1.ineg();
      s = s.neg(true);
    }
    if (a.k2.negative) {
      a.k2.ineg();
      c = c.neg(true);
    }
    n[o * 2] = s;
    n[o * 2 + 1] = c;
    r[o * 2] = a.k1;
    r[o * 2 + 1] = a.k2;
  }
  var u = this._wnafMulAdd(1, n, r, o * 2, i);
  for (var l = 0; l < o * 2; l++) {
    n[l] = null;
    r[l] = null;
  }
  return u;
};
a(l, s.BasePoint);
u.prototype.point = function (e, t, i) {
  return new l(this, e, t, i);
};
u.prototype.pointFromJSON = function (e, t) {
  return l.fromJSON(this, e, t);
};
l.prototype._getBeta = function () {
  if (this.curve.endo) {
    var e = this.precomputed;
    if (e && e.beta) {
      return e.beta;
    }
    var t = this.curve.point(this.x.redMul(this.curve.endo.beta), this.y);
    if (e) {
      var i = this.curve;
      function n(e) {
        return i.point(e.x.redMul(i.endo.beta), e.y);
      }
      e.beta = t;
      t.precomputed = {
        beta: null,
        naf: e.naf && {
          wnd: e.naf.wnd,
          points: e.naf.points.map(n)
        },
        doubles: e.doubles && {
          step: e.doubles.step,
          points: e.doubles.points.map(n)
        }
      };
    }
    return t;
  }
};
l.prototype.toJSON = function () {
  if (this.precomputed) {
    return [this.x, this.y, this.precomputed && {
      doubles: this.precomputed.doubles && {
        step: this.precomputed.doubles.step,
        points: this.precomputed.doubles.points.slice(1)
      },
      naf: this.precomputed.naf && {
        wnd: this.precomputed.naf.wnd,
        points: this.precomputed.naf.points.slice(1)
      }
    }];
  } else {
    return [this.x, this.y];
  }
};
l.fromJSON = function (e, t, i) {
  if (typeof t == "string") {
    t = JSON.parse(t);
  }
  var n = e.point(t[0], t[1], i);
  if (!t[2]) {
    return n;
  }
  function r(t) {
    return e.point(t[0], t[1], i);
  }
  var o = t[2];
  n.precomputed = {
    beta: null,
    doubles: o.doubles && {
      step: o.doubles.step,
      points: [n].concat(o.doubles.points.map(r))
    },
    naf: o.naf && {
      wnd: o.naf.wnd,
      points: [n].concat(o.naf.points.map(r))
    }
  };
  return n;
};
l.prototype.inspect = function () {
  if (this.isInfinity()) {
    return "<EC Point Infinity>";
  } else {
    return "<EC Point x: " + this.x.fromRed().toString(16, 2) + " y: " + this.y.fromRed().toString(16, 2) + ">";
  }
};
l.prototype.isInfinity = function () {
  return this.inf;
};
l.prototype.add = function (e) {
  if (this.inf) {
    return e;
  }
  if (e.inf) {
    return this;
  }
  if (this.eq(e)) {
    return this.dbl();
  }
  if (this.neg().eq(e)) {
    return this.curve.point(null, null);
  }
  if (this.x.cmp(e.x) === 0) {
    return this.curve.point(null, null);
  }
  var t = this.y.redSub(e.y);
  if (t.cmpn(0) !== 0) {
    t = t.redMul(this.x.redSub(e.x).redInvm());
  }
  var i = t.redSqr().redISub(this.x).redISub(e.x);
  var n = t.redMul(this.x.redSub(i)).redISub(this.y);
  return this.curve.point(i, n);
};
l.prototype.dbl = function () {
  if (this.inf) {
    return this;
  }
  var e = this.y.redAdd(this.y);
  if (e.cmpn(0) === 0) {
    return this.curve.point(null, null);
  }
  var t = this.curve.a;
  var i = this.x.redSqr();
  var n = e.redInvm();
  var r = i.redAdd(i).redIAdd(i).redIAdd(t).redMul(n);
  var o = r.redSqr().redISub(this.x.redAdd(this.x));
  var a = r.redMul(this.x.redSub(o)).redISub(this.y);
  return this.curve.point(o, a);
};
l.prototype.getX = function () {
  return this.x.fromRed();
};
l.prototype.getY = function () {
  return this.y.fromRed();
};
l.prototype.mul = function (e) {
  e = new o(e, 16);
  if (this._hasDoubles(e)) {
    return this.curve._fixedNafMul(this, e);
  } else if (this.curve.endo) {
    return this.curve._endoWnafMulAdd([this], [e]);
  } else {
    return this.curve._wnafMul(this, e);
  }
};
l.prototype.mulAdd = function (e, t, i) {
  var n = [this, t];
  var r = [e, i];
  if (this.curve.endo) {
    return this.curve._endoWnafMulAdd(n, r);
  } else {
    return this.curve._wnafMulAdd(1, n, r, 2);
  }
};
l.prototype.jmulAdd = function (e, t, i) {
  var n = [this, t];
  var r = [e, i];
  if (this.curve.endo) {
    return this.curve._endoWnafMulAdd(n, r, true);
  } else {
    return this.curve._wnafMulAdd(1, n, r, 2, true);
  }
};
l.prototype.eq = function (e) {
  return this === e || this.inf === e.inf && (this.inf || this.x.cmp(e.x) === 0 && this.y.cmp(e.y) === 0);
};
l.prototype.neg = function (e) {
  if (this.inf) {
    return this;
  }
  var t = this.curve.point(this.x, this.y.redNeg());
  if (e && this.precomputed) {
    var i = this.precomputed;
    function n(e) {
      return e.neg();
    }
    t.precomputed = {
      naf: i.naf && {
        wnd: i.naf.wnd,
        points: i.naf.points.map(n)
      },
      doubles: i.doubles && {
        step: i.doubles.step,
        points: i.doubles.points.map(n)
      }
    };
  }
  return t;
};
l.prototype.toJ = function () {
  if (this.inf) {
    return this.curve.jpoint(null, null, null);
  } else {
    return this.curve.jpoint(this.x, this.y, this.curve.one);
  }
};
a(h, s.BasePoint);
u.prototype.jpoint = function (e, t, i) {
  return new h(this, e, t, i);
};
h.prototype.toP = function () {
  if (this.isInfinity()) {
    return this.curve.point(null, null);
  }
  var e = this.z.redInvm();
  var t = e.redSqr();
  var i = this.x.redMul(t);
  var n = this.y.redMul(t).redMul(e);
  return this.curve.point(i, n);
};
h.prototype.neg = function () {
  return this.curve.jpoint(this.x, this.y.redNeg(), this.z);
};
h.prototype.add = function (e) {
  if (this.isInfinity()) {
    return e;
  }
  if (e.isInfinity()) {
    return this;
  }
  var t = e.z.redSqr();
  var i = this.z.redSqr();
  var n = this.x.redMul(t);
  var r = e.x.redMul(i);
  var o = this.y.redMul(t.redMul(e.z));
  var a = e.y.redMul(i.redMul(this.z));
  var s = n.redSub(r);
  var c = o.redSub(a);
  if (s.cmpn(0) === 0) {
    if (c.cmpn(0) !== 0) {
      return this.curve.jpoint(null, null, null);
    } else {
      return this.dbl();
    }
  }
  var u = s.redSqr();
  var l = u.redMul(s);
  var h = n.redMul(u);
  var f = c.redSqr().redIAdd(l).redISub(h).redISub(h);
  var d = c.redMul(h.redISub(f)).redISub(o.redMul(l));
  var p = this.z.redMul(e.z).redMul(s);
  return this.curve.jpoint(f, d, p);
};
h.prototype.mixedAdd = function (e) {
  if (this.isInfinity()) {
    return e.toJ();
  }
  if (e.isInfinity()) {
    return this;
  }
  var t = this.z.redSqr();
  var i = this.x;
  var n = e.x.redMul(t);
  var r = this.y;
  var o = e.y.redMul(t).redMul(this.z);
  var a = i.redSub(n);
  var s = r.redSub(o);
  if (a.cmpn(0) === 0) {
    if (s.cmpn(0) !== 0) {
      return this.curve.jpoint(null, null, null);
    } else {
      return this.dbl();
    }
  }
  var c = a.redSqr();
  var u = c.redMul(a);
  var l = i.redMul(c);
  var h = s.redSqr().redIAdd(u).redISub(l).redISub(l);
  var f = s.redMul(l.redISub(h)).redISub(r.redMul(u));
  var d = this.z.redMul(a);
  return this.curve.jpoint(h, f, d);
};
h.prototype.dblp = function (e) {
  if (e === 0) {
    return this;
  }
  if (this.isInfinity()) {
    return this;
  }
  if (!e) {
    return this.dbl();
  }
  if (this.curve.zeroA || this.curve.threeA) {
    var t = this;
    for (var i = 0; i < e; i++) {
      t = t.dbl();
    }
    return t;
  }
  var n = this.curve.a;
  var r = this.curve.tinv;
  var o = this.x;
  var a = this.y;
  var s = this.z;
  var c = s.redSqr().redSqr();
  var u = a.redAdd(a);
  for (i = 0; i < e; i++) {
    var l = o.redSqr();
    var h = u.redSqr();
    var f = h.redSqr();
    var d = l.redAdd(l).redIAdd(l).redIAdd(n.redMul(c));
    var p = o.redMul(h);
    var m = d.redSqr().redISub(p.redAdd(p));
    var g = p.redISub(m);
    var _ = d.redMul(g);
    _ = _.redIAdd(_).redISub(f);
    var v = u.redMul(s);
    if (i + 1 < e) {
      c = c.redMul(f);
    }
    o = m;
    s = v;
    u = _;
  }
  return this.curve.jpoint(o, u.redMul(r), s);
};
h.prototype.dbl = function () {
  if (this.isInfinity()) {
    return this;
  } else if (this.curve.zeroA) {
    return this._zeroDbl();
  } else if (this.curve.threeA) {
    return this._threeDbl();
  } else {
    return this._dbl();
  }
};
h.prototype._zeroDbl = function () {
  var e;
  var t;
  var i;
  if (this.zOne) {
    var n = this.x.redSqr();
    var r = this.y.redSqr();
    var o = r.redSqr();
    var a = this.x.redAdd(r).redSqr().redISub(n).redISub(o);
    a = a.redIAdd(a);
    var s = n.redAdd(n).redIAdd(n);
    var c = s.redSqr().redISub(a).redISub(a);
    var u = o.redIAdd(o);
    u = (u = u.redIAdd(u)).redIAdd(u);
    e = c;
    t = s.redMul(a.redISub(c)).redISub(u);
    i = this.y.redAdd(this.y);
  } else {
    var l = this.x.redSqr();
    var h = this.y.redSqr();
    var f = h.redSqr();
    var d = this.x.redAdd(h).redSqr().redISub(l).redISub(f);
    d = d.redIAdd(d);
    var p = l.redAdd(l).redIAdd(l);
    var m = p.redSqr();
    var g = f.redIAdd(f);
    g = (g = g.redIAdd(g)).redIAdd(g);
    e = m.redISub(d).redISub(d);
    t = p.redMul(d.redISub(e)).redISub(g);
    i = (i = this.y.redMul(this.z)).redIAdd(i);
  }
  return this.curve.jpoint(e, t, i);
};
h.prototype._threeDbl = function () {
  var e;
  var t;
  var i;
  if (this.zOne) {
    var n = this.x.redSqr();
    var r = this.y.redSqr();
    var o = r.redSqr();
    var a = this.x.redAdd(r).redSqr().redISub(n).redISub(o);
    a = a.redIAdd(a);
    var s = n.redAdd(n).redIAdd(n).redIAdd(this.curve.a);
    var c = s.redSqr().redISub(a).redISub(a);
    e = c;
    var u = o.redIAdd(o);
    u = (u = u.redIAdd(u)).redIAdd(u);
    t = s.redMul(a.redISub(c)).redISub(u);
    i = this.y.redAdd(this.y);
  } else {
    var l = this.z.redSqr();
    var h = this.y.redSqr();
    var f = this.x.redMul(h);
    var d = this.x.redSub(l).redMul(this.x.redAdd(l));
    d = d.redAdd(d).redIAdd(d);
    var p = f.redIAdd(f);
    var m = (p = p.redIAdd(p)).redAdd(p);
    e = d.redSqr().redISub(m);
    i = this.y.redAdd(this.z).redSqr().redISub(h).redISub(l);
    var g = h.redSqr();
    g = (g = (g = g.redIAdd(g)).redIAdd(g)).redIAdd(g);
    t = d.redMul(p.redISub(e)).redISub(g);
  }
  return this.curve.jpoint(e, t, i);
};
h.prototype._dbl = function () {
  var e = this.curve.a;
  var t = this.x;
  var i = this.y;
  var n = this.z;
  var r = n.redSqr().redSqr();
  var o = t.redSqr();
  var a = i.redSqr();
  var s = o.redAdd(o).redIAdd(o).redIAdd(e.redMul(r));
  var c = t.redAdd(t);
  var u = (c = c.redIAdd(c)).redMul(a);
  var l = s.redSqr().redISub(u.redAdd(u));
  var h = u.redISub(l);
  var f = a.redSqr();
  f = (f = (f = f.redIAdd(f)).redIAdd(f)).redIAdd(f);
  var d = s.redMul(h).redISub(f);
  var p = i.redAdd(i).redMul(n);
  return this.curve.jpoint(l, d, p);
};
h.prototype.trpl = function () {
  if (!this.curve.zeroA) {
    return this.dbl().add(this);
  }
  var e = this.x.redSqr();
  var t = this.y.redSqr();
  var i = this.z.redSqr();
  var n = t.redSqr();
  var r = e.redAdd(e).redIAdd(e);
  var o = r.redSqr();
  var a = this.x.redAdd(t).redSqr().redISub(e).redISub(n);
  var s = (a = (a = (a = a.redIAdd(a)).redAdd(a).redIAdd(a)).redISub(o)).redSqr();
  var c = n.redIAdd(n);
  c = (c = (c = c.redIAdd(c)).redIAdd(c)).redIAdd(c);
  var u = r.redIAdd(a).redSqr().redISub(o).redISub(s).redISub(c);
  var l = t.redMul(u);
  l = (l = l.redIAdd(l)).redIAdd(l);
  var h = this.x.redMul(s).redISub(l);
  h = (h = h.redIAdd(h)).redIAdd(h);
  var f = this.y.redMul(u.redMul(c.redISub(u)).redISub(a.redMul(s)));
  f = (f = (f = f.redIAdd(f)).redIAdd(f)).redIAdd(f);
  var d = this.z.redAdd(a).redSqr().redISub(i).redISub(s);
  return this.curve.jpoint(h, f, d);
};
h.prototype.mul = function (e, t) {
  e = new o(e, t);
  return this.curve._wnafMul(this, e);
};
h.prototype.eq = function (e) {
  if (e.type === "affine") {
    return this.eq(e.toJ());
  }
  if (this === e) {
    return true;
  }
  var t = this.z.redSqr();
  var i = e.z.redSqr();
  if (this.x.redMul(i).redISub(e.x.redMul(t)).cmpn(0) !== 0) {
    return false;
  }
  var n = t.redMul(this.z);
  var r = i.redMul(e.z);
  return this.y.redMul(r).redISub(e.y.redMul(n)).cmpn(0) === 0;
};
h.prototype.eqXToP = function (e) {
  var t = this.z.redSqr();
  var i = e.toRed(this.curve.red).redMul(t);
  if (this.x.cmp(i) === 0) {
    return true;
  }
  var n = e.clone();
  var r = this.curve.redN.redMul(t);
  while (true) {
    n.iadd(this.curve.n);
    if (n.cmp(this.curve.p) >= 0) {
      return false;
    }
    i.redIAdd(r);
    if (this.x.cmp(i) === 0) {
      return true;
    }
  }
};
h.prototype.inspect = function () {
  if (this.isInfinity()) {
    return "<EC JPoint Infinity>";
  } else {
    return "<EC JPoint x: " + this.x.toString(16, 2) + " y: " + this.y.toString(16, 2) + " z: " + this.z.toString(16, 2) + ">";
  }
};
h.prototype.isInfinity = function () {
  return this.z.cmpn(0) === 0;
};