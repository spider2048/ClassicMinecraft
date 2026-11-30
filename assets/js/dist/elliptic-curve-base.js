var n = require("./bn.js");
var r = require("./elliptic.js").utils;
var o = r.getNAF;
var a = r.getJSF;
var s = r.assert;
function c(e, t) {
  this.type = e;
  this.p = new n(t.p, 16);
  this.red = t.prime ? n.red(t.prime) : n.mont(this.p);
  this.zero = new n(0).toRed(this.red);
  this.one = new n(1).toRed(this.red);
  this.two = new n(2).toRed(this.red);
  this.n = t.n && new n(t.n, 16);
  this.g = t.g && this.pointFromJSON(t.g, t.gRed);
  this._wnafT1 = new Array(4);
  this._wnafT2 = new Array(4);
  this._wnafT3 = new Array(4);
  this._wnafT4 = new Array(4);
  var i = this.n && this.p.div(this.n);
  if (!i || i.cmpn(100) > 0) {
    this.redN = null;
  } else {
    this._maxwellTrick = true;
    this.redN = this.n.toRed(this.red);
  }
}
function u(e, t) {
  this.curve = e;
  this.type = t;
  this.precomputed = null;
}
module.exports = c;
c.prototype.point = function () {
  throw new Error("Not implemented");
};
c.prototype.validate = function () {
  throw new Error("Not implemented");
};
c.prototype._fixedNafMul = function (e, t) {
  s(e.precomputed);
  var i = e._getDoubles();
  var n = o(t, 1);
  var r = (1 << i.step + 1) - (i.step % 2 == 0 ? 2 : 1);
  r /= 3;
  var a = [];
  for (var c = 0; c < n.length; c += i.step) {
    var u = 0;
    for (t = c + i.step - 1; t >= c; t--) {
      u = (u << 1) + n[t];
    }
    a.push(u);
  }
  var l = this.jpoint(null, null, null);
  var h = this.jpoint(null, null, null);
  for (var f = r; f > 0; f--) {
    for (c = 0; c < a.length; c++) {
      if ((u = a[c]) === f) {
        h = h.mixedAdd(i.points[c]);
      } else if (u === -f) {
        h = h.mixedAdd(i.points[c].neg());
      }
    }
    l = l.add(h);
  }
  return l.toP();
};
c.prototype._wnafMul = function (e, t) {
  var i = 4;
  var n = e._getNAFPoints(i);
  i = n.wnd;
  var r = n.points;
  var a = o(t, i);
  var c = this.jpoint(null, null, null);
  for (var u = a.length - 1; u >= 0; u--) {
    for (t = 0; u >= 0 && a[u] === 0; u--) {
      t++;
    }
    if (u >= 0) {
      t++;
    }
    c = c.dblp(t);
    if (u < 0) {
      break;
    }
    var l = a[u];
    s(l !== 0);
    c = e.type === "affine" ? l > 0 ? c.mixedAdd(r[l - 1 >> 1]) : c.mixedAdd(r[-l - 1 >> 1].neg()) : l > 0 ? c.add(r[l - 1 >> 1]) : c.add(r[-l - 1 >> 1].neg());
  }
  if (e.type === "affine") {
    return c.toP();
  } else {
    return c;
  }
};
c.prototype._wnafMulAdd = function (e, t, i, n, r) {
  var s = this._wnafT1;
  var c = this._wnafT2;
  var u = this._wnafT3;
  var l = 0;
  for (var h = 0; h < n; h++) {
    var f = (S = t[h])._getNAFPoints(e);
    s[h] = f.wnd;
    c[h] = f.points;
  }
  for (h = n - 1; h >= 1; h -= 2) {
    var d = h - 1;
    var p = h;
    if (s[d] === 1 && s[p] === 1) {
      var m = [t[d], null, null, t[p]];
      if (t[d].y.cmp(t[p].y) === 0) {
        m[1] = t[d].add(t[p]);
        m[2] = t[d].toJ().mixedAdd(t[p].neg());
      } else if (t[d].y.cmp(t[p].y.redNeg()) === 0) {
        m[1] = t[d].toJ().mixedAdd(t[p]);
        m[2] = t[d].add(t[p].neg());
      } else {
        m[1] = t[d].toJ().mixedAdd(t[p]);
        m[2] = t[d].toJ().mixedAdd(t[p].neg());
      }
      var g = [-3, -1, -5, -7, 0, 7, 5, 1, 3];
      var _ = a(i[d], i[p]);
      l = Math.max(_[0].length, l);
      u[d] = new Array(l);
      u[p] = new Array(l);
      for (var v = 0; v < l; v++) {
        var y = _[0][v] | 0;
        var b = _[1][v] | 0;
        u[d][v] = g[(y + 1) * 3 + (b + 1)];
        u[p][v] = 0;
        c[d] = m;
      }
    } else {
      u[d] = o(i[d], s[d]);
      u[p] = o(i[p], s[p]);
      l = Math.max(u[d].length, l);
      l = Math.max(u[p].length, l);
    }
  }
  var E = this.jpoint(null, null, null);
  var T = this._wnafT4;
  for (h = l; h >= 0; h--) {
    var A = 0;
    while (h >= 0) {
      var x = true;
      for (v = 0; v < n; v++) {
        T[v] = u[v][h] | 0;
        if (T[v] !== 0) {
          x = false;
        }
      }
      if (!x) {
        break;
      }
      A++;
      h--;
    }
    if (h >= 0) {
      A++;
    }
    E = E.dblp(A);
    if (h < 0) {
      break;
    }
    for (v = 0; v < n; v++) {
      var S;
      var C = T[v];
      if (C !== 0) {
        if (C > 0) {
          S = c[v][C - 1 >> 1];
        } else if (C < 0) {
          S = c[v][-C - 1 >> 1].neg();
        }
        E = S.type === "affine" ? E.mixedAdd(S) : E.add(S);
      }
    }
  }
  for (h = 0; h < n; h++) {
    c[h] = null;
  }
  if (r) {
    return E;
  } else {
    return E.toP();
  }
};
c.BasePoint = u;
u.prototype.eq = function () {
  throw new Error("Not implemented");
};
u.prototype.validate = function () {
  return this.curve.validate(this);
};
c.prototype.decodePoint = function (e, t) {
  e = r.toArray(e, t);
  var i = this.p.byteLength();
  if ((e[0] === 4 || e[0] === 6 || e[0] === 7) && e.length - 1 == i * 2) {
    if (e[0] === 6) {
      s(e[e.length - 1] % 2 == 0);
    } else if (e[0] === 7) {
      s(e[e.length - 1] % 2 == 1);
    }
    return this.point(e.slice(1, 1 + i), e.slice(1 + i, 1 + i * 2));
  }
  if ((e[0] === 2 || e[0] === 3) && e.length - 1 === i) {
    return this.pointFromX(e.slice(1, 1 + i), e[0] === 3);
  }
  throw new Error("Unknown point format");
};
u.prototype.encodeCompressed = function (e) {
  return this.encode(e, true);
};
u.prototype._encode = function (e) {
  var t = this.curve.p.byteLength();
  var i = this.getX().toArray("be", t);
  if (e) {
    return [this.getY().isEven() ? 2 : 3].concat(i);
  } else {
    return [4].concat(i, this.getY().toArray("be", t));
  }
};
u.prototype.encode = function (e, t) {
  return r.encode(this._encode(t), e);
};
u.prototype.precompute = function (e) {
  if (this.precomputed) {
    return this;
  }
  var t = {
    doubles: null,
    naf: null,
    beta: null
  };
  t.naf = this._getNAFPoints(8);
  t.doubles = this._getDoubles(4, e);
  t.beta = this._getBeta();
  this.precomputed = t;
  return this;
};
u.prototype._hasDoubles = function (e) {
  if (!this.precomputed) {
    return false;
  }
  var t = this.precomputed.doubles;
  return !!t && t.points.length >= Math.ceil((e.bitLength() + 1) / t.step);
};
u.prototype._getDoubles = function (e, t) {
  if (this.precomputed && this.precomputed.doubles) {
    return this.precomputed.doubles;
  }
  var i = [this];
  var n = this;
  for (var r = 0; r < t; r += e) {
    for (var o = 0; o < e; o++) {
      n = n.dbl();
    }
    i.push(n);
  }
  return {
    step: e,
    points: i
  };
};
u.prototype._getNAFPoints = function (e) {
  if (this.precomputed && this.precomputed.naf) {
    return this.precomputed.naf;
  }
  var t = [this];
  for (var i = (1 << e) - 1, n = i === 1 ? null : this.dbl(), r = 1; r < i; r++) {
    t[r] = t[r - 1].add(n);
  }
  return {
    wnd: e,
    points: t
  };
};
u.prototype._getBeta = function () {
  return null;
};
u.prototype.dblp = function (e) {
  var t = this;
  for (var i = 0; i < e; i++) {
    t = t.dbl();
  }
  return t;
};