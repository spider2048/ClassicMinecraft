var n = require("./noa-chunk-constants.js");
var r = require("./ndarray.js");
window.ndarray = r;
module.exports = m;
var o;
var a;
var s;
var c;
var u = require("./noa-terrain-mesher.js");
var l = require("./noa-object-mesher.js");
var h = n.ID_MASK;
n.VAR_MASK;
var f = n.SOLID_BIT;
var d = n.OPAQUE_BIT;
var p = n.OBJECT_BIT;
function m(e, t, i, n, u, h) {
  this.id = t;
  this.noa = e;
  this.isDisposed = false;
  this.isGenerated = false;
  this.inInvalid = false;
  this.octreeBlock = null;
  this.isEmpty = false;
  this.isFull = false;
  var f = h + 2;
  var d = new Uint16Array(f * f * f);
  this.array = new r(d, [f, f, f]);
  this.i = i;
  this.j = n;
  this.k = u;
  this.size = h;
  this.x = i * h;
  this.y = n * h;
  this.z = u * h;
  this._terrainDirty = false;
  this._objectsDirty = false;
  (function (e) {
    o = e.registry._blockSolidity;
    a = e.registry._blockOpacity;
    s = e.registry._blockMesh;
    c = e.registry._blockHandlers;
  })(e);
  y(this);
  l.initChunk(this);
}
function g(e, t, i, n, r, o) {
  var a = c[t];
  if (a) {
    var s = a[i];
    if (s) {
      var u = e.size;
      if (!(n < 0) && !(r < 0) && !(o < 0) && !(n >= u) && !(r >= u) && !(o >= u)) {
        s(e.x + n, e.y + r, e.z + o);
      }
    }
  }
}
function _(e) {
  return e !== 0 && (!(e & p) || !!(e & f));
}
function v(e) {
  var t = e;
  if (o[e]) {
    t |= f;
  }
  if (a[e]) {
    t |= d;
  }
  if (s[e]) {
    t |= p;
  }
  return t;
}
function y(e) {
  var t = e.array;
  var i = e.size;
  e._unpaddedView = t.lo(1, 1, 1).hi(i, i, i);
}
function b(e, t, i, n, r) {
  l.addObjectBlock(e, t, i, n, r);
  e._objectsDirty = true;
}
m.prototype.get = function (e, t, i) {
  return h & this._unpaddedView.get(e, t, i);
};
m.prototype.getSolidityAt = function (e, t, i) {
  return !!(f & this._unpaddedView.get(e, t, i));
};
m.prototype.set = function (e, t, i, n) {
  var r = this._unpaddedView.get(e, t, i);
  var o = r & h;
  if (n !== o) {
    var a = v(n);
    this._unpaddedView.set(e, t, i, a);
    if (r & p) {
      (function (e, t, i, n) {
        l.removeObjectBlock(e, t, i, n);
        e._objectsDirty = true;
      })(this, e, t, i);
    }
    if (a & p) {
      b(this, n, e, t, i);
    }
    if (a !== 0) {
      this.isEmpty = false;
    }
    if (!(a & d)) {
      this.isFull = false;
    }
    g(this, o, "onUnset", e, t, i);
    g(this, n, "onSet", e, t, i);
    if (_(r) || _(a)) {
      this._terrainDirty = true;
    }
  }
};
m.prototype.mesh = function (e, t, i, n, r) {
  return u.meshChunk(this, e, t, i, n, r);
};
m.prototype.updateMeshes = function () {
  if (this._terrainDirty) {
    this.noa.rendering.removeTerrainMesh(this);
    var e = this.mesh();
    if (e) {
      this.noa.rendering.addTerrainMesh(this, e);
    }
    this._terrainDirty = false;
  }
  if (this._objectsDirty) {
    l.buildObjectMesh(this);
    this._objectsDirty = false;
  }
};
m.prototype.initData = function () {
  y(this);
  var e = d;
  var t = true;
  var i = this.array;
  var n = i.data;
  for (var r = i.shape[0], o = i.stride[2], a = (this._objectMeshes, 0); a < r; ++a) {
    var s = a === 0 || a === r - 1;
    for (var c = 0; c < r; ++c) {
      for (var u = i.index(a, c, 0), l = s || c === 0 || c === r - 1, f = 0; f < r; ++f, u += o) {
        var m = n[u] & h;
        if (m !== 0) {
          var _ = v(m) | 0;
          n[u] = _;
          e &= _;
          t = false;
          if (!l && f !== 0 && f !== r - 1) {
            if (p & _) {
              b(this, m, a - 1, c - 1, f - 1);
            }
            g(this, m, "onLoad", a - 1, c - 1, f - 1);
          }
        } else {
          e = 0;
        }
      }
    }
  }
  this.isFull = !!(e & d);
  this.isEmpty = !!t;
  this._terrainDirty = !this.isFull && !this.isEmpty;
  this.isGenerated = true;
};
m.prototype.dispose = function () {
  (function (e, t) {
    var i = e._unpaddedView;
    var n = i.data;
    var r = i.stride[0];
    var o = i.stride[1];
    var a = i.stride[2];
    for (var s = i.shape[0], c = i.offset, u = 0; u < s; ++u) {
      for (var l = 0; l < s; ++l) {
        for (var f = 0; f < s; ++f) {
          var d = h & n[c];
          g(e, d, t, u, l, f);
          c += a;
        }
        c -= a * s;
        c += o;
      }
      c -= o * s;
      c += r;
    }
  })(this, "onUnload");
  l.disposeChunk(this);
  this.array.data = null;
  this.array = null;
  this._unpaddedView = null;
  this.isGenerated = false;
  this.isDisposed = true;
};