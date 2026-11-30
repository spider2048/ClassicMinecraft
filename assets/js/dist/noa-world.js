var n = require("./extend-3.0.2.js");
require("./ndarray.js");
var r = require("./ndarray-hash.js");
var o = require("./events.js").EventEmitter;
var a = require("./noa-chunk.js");
module.exports = function (e, t) {
  return new c(e, t);
};
var s = {
  chunkSize: 24,
  chunkAddDistance: 3,
  chunkRemoveDistance: 4
};
function c(e, t) {
  this.noa = e;
  var i = n(s, t);
  this.userData = null;
  this.playerChunkLoaded = false;
  this.Chunk = a;
  this.chunkSize = i.chunkSize;
  this.chunkAddDistance = i.chunkAddDistance;
  this.chunkRemoveDistance = i.chunkRemoveDistance;
  if (this.chunkRemoveDistance < this.chunkAddDistance) {
    this.chunkRemoveDistance = this.chunkAddDistance;
  }
  this._chunkIDsToAdd = [];
  this._chunkIDsToRemove = [];
  this._chunkIDsInMemory = [];
  this._chunkIDsToCreate = [];
  this._chunkIDsToMesh = [];
  this._chunkIDsToMeshFirst = [];
  this._maxChunksPendingCreation = 20;
  this._maxChunksPendingMeshing = 20;
  this._maxProcessingPerTick = 9;
  this._maxProcessingPerRender = 5;
  this._blockChanges = 0;
  var o = this;
  e.on("beforeRender", function () {
    (function (e) {
      var t = performance.now() + e._maxProcessingPerRender;
      var i = false;
      while (!i && performance.now() < t) {
        if (!(i = g(e, true))) {
          0;
        }
      }
    })(o);
  });
  this._chunkHash = r([1024, 1024, 1024]);
}
function u(e, t, i, n) {
  var r = 0;
  var o = 0;
  var a = 0;
  var s = true;
  var c = false;
  var u = undefined;
  try {
    for (var l, d = i[Symbol.iterator](); !(s = (l = d.next()).done); s = true) {
      var p = l.value;
      if (p.size) {
        if (p.isInvalid) {
          r++;
        }
      } else {
        var m = h(p);
        var g = f(e, m[0], m[1], m[2]);
        if (g.isInvalid) {
          r++;
        }
        if (g.isFull) {
          o++;
        }
        if (g.isEmpty) {
          a++;
        }
      }
    }
  } catch (e) {
    c = true;
    u = e;
  } finally {
    try {
      if (!s && d.return != null) {
        d.return();
      }
    } finally {
      if (c) {
        throw u;
      }
    }
  }
  var _ = (i.length + "        ").substr(0, 6);
  var v = n ? [", ", o, " full, ", a, " empty"].join("") : "";
  console.log(t, _, r, "invalid" + v);
}
function l(e, t, i) {
  return e + "|" + t + "|" + i;
}
function h(e) {
  var t = e.split("|");
  return [parseInt(t[0]), parseInt(t[1]), parseInt(t[2])];
}
function f(e, t, i, n) {
  var r = p(t | 0);
  var o = p(i | 0);
  var a = p(n | 0);
  return e._chunkHash.get(r, o, a);
}
function d(e, t, i, n, r) {
  var o = p(t | 0);
  var a = p(i | 0);
  var s = p(n | 0);
  e._chunkHash.set(o, a, s, r);
}
function p(e) {
  return ((e | 0) % 1024 + 1024) % 1024;
}
function m(e) {
  var t;
  var i;
  var n;
  var r;
  var o;
  var s = true;
  if (e._chunkIDsToRemove.length) {
    var c = h(e._chunkIDsToRemove.pop());
    t = e;
    i = c[0];
    n = c[1];
    r = c[2];
    o = f(t, i, n, r);
    t.emit("chunkBeingRemoved", o.id, o.array, o.userData);
    t.noa.rendering.disposeChunkForRendering(o);
    o.dispose();
    d(t, i, n, r, 0);
    b(o.id, t._chunkIDsInMemory);
    b(o.id, t._chunkIDsToMesh);
    b(o.id, t._chunkIDsToMeshFirst);
    if (o.isInvalid) {
      t._lastPlayerChunkID = "";
    }
    E(e, "removed");
    T("removed");
    s = false;
  }
  if (e._chunkIDsToCreate.length >= e._maxChunksPendingCreation) {
    return s;
  }
  if (e._chunkIDsToMesh.length >= e._maxChunksPendingMeshing) {
    return s;
  }
  if (e._chunkIDsToAdd.length) {
    var u = e._chunkIDsToAdd.shift();
    (function (e, t) {
      var i = h(t);
      var n = i[0];
      var r = i[1];
      var o = i[2];
      if (n < -1 || r < -1 || o < -1) {
        return;
      }
      if (n >= e.noa.worldSize / e.chunkSize + 1 || r > 64 / e.chunkSize || o >= e.noa.worldSize / e.chunkSize + 1) {
        return;
      }
      var s = e.chunkSize;
      var c = new a(e.noa, t, n, r, o, s);
      d(e, n, r, o, c);
      var u = n * s - 1;
      var l = r * s - 1;
      var f = o * s - 1;
      y(t, e._chunkIDsToCreate);
      e.emit("worldDataNeeded", t, c.array, u, l, f);
    })(e, u);
    T("requested");
    E(e, "requested");
    s = false;
  }
  return s;
}
function g(e, t) {
  var i;
  if (e._chunkIDsToMeshFirst.length) {
    i = e._chunkIDsToMeshFirst.pop();
  } else {
    if (t || !e._chunkIDsToMesh.length) {
      return true;
    }
    i = e._chunkIDsToMesh.pop();
  }
  var n = h(i);
  var r = f(e, n[0], n[1], n[2]);
  if (!r.isInvalid) {
    r.updateMeshes();
    E(e, "meshed");
    T("meshed");
    return false;
  }
}
function _(e, t, i, n, r, o, a, s) {
  var c = f(e, t, i, n);
  if (c) {
    c.set(r, o, a, s);
    y(c.id, e._chunkIDsToMeshFirst);
    e.emit("chunkChanged", c);
  }
}
function v(e, t) {
  var i = Object.keys(t);
  i.sort(function (e, i) {
    return t[e] - t[i];
  });
  return i.map(function (t) {
    return e[t];
  });
}
function y(e, t) {
  if (!(t.indexOf(e) >= 0)) {
    t.push(e);
  }
}
function b(e, t) {
  var i = t.indexOf(e);
  if (i >= 0) {
    t.splice(i, 1);
  }
}
c.prototype = Object.create(o.prototype);
c.prototype.getBlockID = function (e, t, i) {
  var n = this.chunkSize;
  var r = Math.floor(e / n);
  var o = Math.floor(t / n);
  var a = Math.floor(i / n);
  var s = f(this, r, o, a);
  if (s) {
    return s.get(e - r * n, t - o * n, i - a * n);
  } else {
    return 0;
  }
};
c.prototype.getBlockSolidity = function (e, t, i) {
  var n = this.chunkSize;
  var r = Math.floor(e / this.chunkSize) | 0;
  var o = Math.floor(t / this.chunkSize) | 0;
  var a = Math.floor(i / this.chunkSize) | 0;
  var s = f(this, r, o, a);
  if (s) {
    return s.getSolidityAt(e - r * n, t - o * n, i - a * n);
  } else {
    return 0;
  }
};
c.prototype.getBlockOpacity = function (e, t, i) {
  return this.noa.registry._blockOpacity[this.getBlockID(e, t, i)];
};
c.prototype.getBlockTransparency = function (e, t, i) {
  return this.noa.registry._blockTransparency[this.getBlockID(e, t, i)];
};
c.prototype.getBlockFluidity = function (e, t, i) {
  return this.noa.registry._blockIsFluid[this.getBlockID(e, t, i)];
};
c.prototype.getBlockProperties = function (e, t, i) {
  return this.noa.registry._blockProps[this.getBlockID(e, t, i)];
};
c.prototype.getBlockObjectMesh = function (e, t, i) {
  var n = this.chunkSize;
  var r = Math.floor(e / n);
  var o = Math.floor(t / n);
  var a = Math.floor(i / n);
  var s = f(this, r, o, a);
  if (s) {
    return s.getObjectMeshAt(e - r * n, t - o * n, i - a * n);
  } else {
    return null;
  }
};
c.prototype.setBlockID = function (e, t, i, n) {
  var r = this.chunkSize;
  var o = Math.floor(t / r);
  var a = Math.floor(i / r);
  var s = Math.floor(n / r);
  t -= o * r;
  i -= a * r;
  n -= s * r;
  ++this._blockChanges;
  (function (e, t, i, n, r, o, a, s, c) {
    var u = o === 0 ? -1 : o === r - 1 ? 1 : 0;
    var l = a === 0 ? -1 : a === r - 1 ? 1 : 0;
    var h = s === 0 ? -1 : s === r - 1 ? 1 : 0;
    for (var f = -1; f < 2; ++f) {
      for (var d = -1; d < 2; ++d) {
        for (var p = -1; p < 2; ++p) {
          if ((f === 0 || f === u) && (d === 0 || d === l) && (p === 0 || p === h)) {
            _(e, t + f, i + d, n + p, [r, o, -1][f + 1], [r, a, -1][d + 1], [r, s, -1][p + 1], c);
          }
        }
      }
    }
  })(this, o, a, s, r, t, i, n, e);
};
c.prototype.isBoxUnobstructed = function (e) {
  var t = Math.floor;
  var i = e.base;
  var n = e.max;
  var r = t(i[0]);
  for (var o = t(n[0]) + 1, a = t(i[1]), s = t(n[1]) + 1, c = t(i[2]), u = t(n[2]) + 1, l = r; l < o; l++) {
    for (var h = a; h < s; h++) {
      for (var f = c; f < u; f++) {
        if (this.getBlockSolidity(l, h, f)) {
          return false;
        }
      }
    }
  }
  return true;
};
c.prototype.tick = function () {
  T("start");
  var e = function (e) {
    var t = e.noa.getPlayerPosition();
    var i = e.chunkSize;
    var n = Math.floor(t[0] / i);
    var r = Math.floor(t[1] / i);
    var o = Math.floor(t[2] / i);
    return [n, r, o];
  }(this);
  var t = l(e[0], e[1], e[2]);
  if (t != this._lastPlayerChunkID) {
    (function (e, t, i, n) {
      for (var r = Math.ceil(e.chunkAddDistance), o = e._chunkIDsToCreate, a = [], s = [], c = e.chunkAddDistance * e.chunkAddDistance, u = t - r; u <= t + r; ++u) {
        for (var h = i - r; h <= i + r; ++h) {
          for (var d = n - r; d <= n + r; ++d) {
            var p = u - t;
            var m = h - i;
            var g = d - n;
            var _ = p * p + m * m + g * g;
            if (!(_ > c) && !f(e, u, h, d)) {
              var y = l(u, h, d);
              if (!(o.indexOf(y) > -1)) {
                a.push(y);
                s.push(_);
              }
            }
          }
        }
      }
      e._chunkIDsToAdd = v(a, s);
    })(this, e[0], e[1], e[2]);
    (function (e, t, i, n) {
      var r = e.chunkRemoveDistance * e.chunkRemoveDistance;
      for (var o = e._chunkIDsInMemory, a = [], s = [], c = 0; c < o.length; c++) {
        var u = o[c];
        var l = h(u);
        var d = l[0] - t;
        var p = l[1] - i;
        var m = l[2] - n;
        var g = d * d + p * p + m * m;
        if (g < r) {
          var _ = f(e, l[0], l[1], l[2]);
          if (!_.isInvalid) {
            continue;
          }
          g *= -1;
        }
        a.push(u);
        s.push(g);
      }
      e._chunkIDsToRemove = v(a, s);
    })(this, e[0], e[1], e[2]);
  }
  this._lastPlayerChunkID = t;
  T("build queues");
  E(this, "start");
  for (var i = performance.now() + this._maxProcessingPerTick, n = false; !n && performance.now() < i;) {
    n = g(this, false);
    n &= m(this);
  }
  E(this, "end");
  var r = f(this, e[0], e[1], e[2]);
  var o = !!r && !!r.isGenerated && !r.isInvalid;
  this.playerChunkLoaded = o;
  T("end");
};
c.prototype.setChunkData = function (e, t, i) {
  E(this, "received");
  var n = h(e);
  var r = f(this, n[0], n[1], n[2]);
  if (r && !r.isInvalid) {
    r.array = t;
    if (i) {
      r.userData = i;
    }
    r.initData();
    y(e, this._chunkIDsInMemory);
    b(e, this._chunkIDsToCreate);
    this.noa.rendering.prepareChunkForRendering(r);
    y(e, this._chunkIDsToMesh);
    this.emit("chunkAdded", r);
  }
};
c.prototype.invalidateAllChunks = function () {
  var e = this._chunkIDsInMemory.concat(this._chunkIDsToCreate);
  var t = true;
  var i = false;
  var n = undefined;
  try {
    for (var r, o = e[Symbol.iterator](); !(t = (r = o.next()).done); t = true) {
      var a = h(r.value);
      f(this, a[0], a[1], a[2]).isInvalid = true;
    }
  } catch (e) {
    i = true;
    n = e;
  } finally {
    try {
      if (!t && o.return != null) {
        o.return();
      }
    } finally {
      if (i) {
        throw n;
      }
    }
  }
  this._lastPlayerChunkID = "";
};
c.prototype.report = function () {
  console.log("World report - playerChunkLoaded: ", this.playerChunkLoaded);
  u(this, "  to add     ", this._chunkIDsToAdd);
  u(this, "  to remove: ", this._chunkIDsToRemove);
  u(this, "  in memory: ", this._chunkIDsInMemory, true);
  u(this, "  creating:  ", this._chunkIDsToCreate);
  u(this, "  meshing:   ", this._chunkIDsToMesh);
};
function E(e, t) {}
function T(e) {}