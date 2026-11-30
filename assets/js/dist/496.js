module.exports = a;
var i = BABYLON.Vector3;
var n = BABYLON.Color3;
function r() {
  this.position = i.Zero();
  this.velocity = i.Zero();
  this.size = 1;
  this.age = 0;
  this.lifetime = 1;
}
function o(e) {
  e.position.copyFromFloats(0, 0, 0);
  e.velocity.x = (Math.random() - 0.5) * 5;
  e.velocity.y = Math.random() * 0.5 * 5 + 2;
  e.velocity.z = (Math.random() - 0.5) * 5;
  e.size = Math.random() * 1;
  e.age = 0;
  e.lifetime = 2;
}
function a(e, t, n, a, s, u, l) {
  e ||= 100;
  if (isNaN(t)) {
    t = 0;
  }
  if (!n) {
    throw "Invalid scene passed to mesh-particle-system";
  }
  a = a || {
    r: 1,
    g: 1,
    b: 1,
    a: 1
  };
  s = s || [0, 1];
  u = u || [0, 1];
  this.capacity = e;
  this.rate = t;
  this.mesh = new BABYLON.Mesh("MPS-mesh", n);
  this.material = null;
  this.texture = null;
  this.gravity = -1;
  this.friction = 0.85;
  this.fps = 60;
  this.disposeOnEmpty = false;
  this.stopOnEmpty = false;
  this.parent = null;
  this.onDispose = null;
  this.game = l;
  this._scene = n;
  this._alive = 0;
  this._data = new Float32Array(e * c);
  this._dummyParticle = new r();
  this._color0 = new BABYLON.Color4(a.r, a.g, a.b, a.a);
  this._color1 = new BABYLON.Color4(a.r, a.g, a.b, a.a);
  this._updateColors = false;
  this._size0 = 1;
  this._size1 = 1;
  this._positions = [];
  this._colors = [];
  this._playing = false;
  this._disposed = false;
  this._lastPos = i.Zero();
  this._startingThisFrame = false;
  this._toEmit = 0;
  this._createdOwnMaterial = false;
  this._needsColorUpdate = true;
  var h = this._positions;
  var f = this._colors;
  var d = [];
  var p = [];
  s[0];
  u[1];
  s[1];
  u[1];
  s[1];
  u[0];
  s[0];
  u[0];
  for (var m = 0; m < e; m++) {
    h.push(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    d.push(m * 4, m * 4 + 1, m * 4 + 2);
    d.push(m * 4, m * 4 + 2, m * 4 + 3);
    var g = 1 / 16 * Math.floor(Math.random() * 12);
    var _ = g + 0.25;
    p.push(_, g, g, g, g, _, _, _);
    for (var v = 0; v < 4; v++) {
      f.push(a.r, a.g, a.b, a.a);
    }
  }
  var y = new BABYLON.VertexData();
  y.positions = h;
  y.indices = d;
  y.uvs = p;
  y.colors = f;
  y.applyToMesh(this.mesh, true);
  this.initParticle = o;
  var b = this;
  this.curriedAnimate = function () {
    b.animate(b._scene.getEngine().getDeltaTime() * 0.001);
  };
}
var s = a;
s.prototype.start = function () {
  if (!this._playing) {
    if (this._disposed) {
      throw new Error("Already disposed");
    }
    this._scene.registerBeforeRender(this.curriedAnimate);
    (function (e) {
      var t = e._dummyParticle;
      var n = 0;
      var r = new i(Infinity, Infinity, Infinity);
      var o = new i(-Infinity, -Infinity, -Infinity);
      var a = e.gravity / 2;
      for (var s = 0; s < 30; ++s) {
        e.initParticle(t);
        l(r, o, t.position.x, t.position.y, t.position.z);
        var c = t.lifetime;
        var u = t.position.x + c * t.velocity.x;
        var h = t.position.y + c * t.velocity.y + c * c * a;
        var f = t.position.z + c * t.velocity.z;
        l(r, o, u, h, f);
        n = Math.max(n, t.size);
      }
      r.subtractFromFloatsToRef(n, n, n, r);
      o.subtractFromFloatsToRef(-n, -n, -n, o);
      e.mesh._boundingInfo = new BABYLON.BoundingInfo(r, o);
    })(this);
    this._playing = true;
    this._startingThisFrame = true;
  }
};
s.prototype.stop = function () {
  if (this._playing) {
    this._scene.unregisterBeforeRender(this.curriedAnimate);
    this._playing = false;
  }
};
s.prototype.setTexture = function (e, t) {
  if (t) {
    if (this.material && this._createdOwnMaterial) {
      this.material.dispose(false, false);
    }
    this.material = t;
    this._createdOwnMaterial = false;
  } else if (!this.material) {
    this.material = new BABYLON.StandardMaterial("MPS-mat", this._scene);
    this.material.specularColor = n.Black();
    this.material.emissiveColor = n.White();
    this.material.checkReadyOnlyOnce = true;
    this._createdOwnMaterial = true;
  }
  this.mesh.material = this.material;
  this.texture = e;
  this._needsColorUpdate = true;
};
s.prototype.setAlphaRange = function (e, t) {
  this._color0.a = e;
  this._color1.a = t;
  this._needsColorUpdate = true;
};
s.prototype.setColorRange = function (e, t) {
  this._color0.r = e.r;
  this._color0.g = e.g;
  this._color0.b = e.b;
  this._color1.r = t.r;
  this._color1.g = t.g;
  this._color1.b = t.b;
  this._needsColorUpdate = true;
};
s.prototype.setSizeRange = function (e, t) {
  this._size0 = e;
  this._size1 = t;
};
s.prototype.emit = function (e) {
  this.start();
  this._toEmit += e;
};
s.prototype.dispose = function () {
  if (this.onDispose) {
    this.onDispose();
  }
  (function (e) {
    e.stop();
    if (e._createdOwnMaterial) {
      e.material.ambientTexture = null;
      e.material.opacityTexture = null;
      e.material.diffuseTexture = null;
      e.material.dispose(false, false);
    }
    e.material = null;
    e.mesh.geometry.dispose();
    e.mesh.dispose();
    e.mesh = null;
    e.texture = null;
    e.curriedAnimate = null;
    e.initParticle = null;
    e._scene = null;
    e._dummyParticle = null;
    e._color0 = null;
    e._color1 = null;
    e._data = null;
    e._positions.length = 0;
    e._colors.length = 0;
    e._positions = null;
    e._colors = null;
    e.parent = null;
    e._disposed = true;
  })(this);
};
var c = 9;
function u(e, t) {
  return Math.abs(e - t) < 0.00001;
}
function l(e, t, i, n, r) {
  if (i < e.x) {
    e.x = i;
  } else if (i > t.x) {
    t.x = i;
  }
  if (n < e.y) {
    e.y = n;
  } else if (n > t.y) {
    t.y = n;
  }
  if (r < e.z) {
    e.z = r;
  } else if (r > t.z) {
    t.z = r;
  }
}
function h(e) {
  var t = e._dummyParticle;
  e.initParticle(t);
  var i = e._data;
  var n = e._alive * c;
  i[n] = t.position.x;
  i[n + 1] = t.position.y;
  i[n + 2] = t.position.z;
  i[n + 3] = t.velocity.x;
  i[n + 4] = t.velocity.y;
  i[n + 5] = t.velocity.z;
  i[n + 6] = t.size;
  i[n + 7] = t.age;
  i[n + 8] = t.lifetime;
  e._alive += 1;
}
function f(e, t) {
  var i = e._data;
  var n = (e._alive - 1) * c;
  var r = t * c;
  for (var o = 0; o < c; ++o) {
    i[r + o] = i[n + o];
  }
  e._alive -= 1;
}
function d(e) {
  return e != 0 && e != 7 && e != 17 && e != 40 && e != 41 && e != 5 && e != 6 && e != 8 && e != 15 && e != 16;
}
s.prototype.animate = function (e) {
  if (this && this._needsColorUpdate) {
    (function (e) {
      e._needsColorUpdate = false;
      var t = e._color0;
      var i = e._color1;
      var r = !u(t.a, 1) || !u(t.a, i.a);
      var o = !u(t.r, i.r) || !u(t.g, i.g) || !u(t.b, i.b);
      e._updateColors = r || o;
      e.mesh.hasVertexAlpha = r;
      if (e.material) {
        if (o || r) {
          e.material.diffuseTexture = null;
          e.material.ambientTexture = e.texture;
          e.material.opacityTexture = e.texture;
          e.material.diffuseColor = n.White();
          e.material.useAlphaFromDiffuseTexture = true;
          if (e.texture) {
            e.texture.hasAlpha = false;
          }
        } else {
          e.material.diffuseTexture = e.texture;
          e.material.ambientTexture = null;
          e.material.opacityTexture = null;
          e.material.diffuseColor = new n(t.r, t.g, t.b);
          e.material.useAlphaFromDiffuseTexture = false;
          if (e.texture) {
            e.texture.hasAlpha = true;
          }
        }
      }
    })(this);
  }
  if (e > 0.1) {
    e = 0.1;
  }
  (function (e) {
    if (e.parent) {
      var t = e.parent.absolutePosition;
      if (e._startingThisFrame) {
        t = e.parent.getAbsolutePosition();
        e._startingThisFrame = false;
      }
      e.mesh.position.copyFrom(t);
    }
    var i = e.mesh.position.x - e._lastPos.x;
    var n = e.mesh.position.y - e._lastPos.y;
    var r = e.mesh.position.z - e._lastPos.z;
    e._lastPos.copyFrom(e.mesh.position);
    if (Math.abs(i) + Math.abs(n) + Math.abs(r) < 0.001) {
      return;
    }
    for (var o = e._alive, a = e._data, s = 0; s < o; s++) {
      var u = s * c;
      a[u] -= i;
      a[u + 1] -= n;
      a[u + 2] -= r;
    }
  })(this);
  (function (e, t) {
    e._toEmit += t;
    var i = Math.floor(e._toEmit);
    e._toEmit -= i;
    var n = e._alive + i;
    if (n > e.capacity) {
      n = e.capacity;
    }
    while (e._alive < n) {
      h(e);
    }
  })(this, this.rate * e);
  (function (e, t) {
    var i = e.gravity * t;
    var n = e._data;
    var r = e.friction;
    var o = 0;
    var a = e.mesh.position;
    for (var s = 0; s < e._alive; ++s) {
      n[o + 4] += i;
      n[o] += n[o + 3] * t;
      n[o + 1] += n[o + 4] * t;
      n[o + 2] += n[o + 5] * t;
      var u = a.x + n[o];
      var l = a.y + n[o + 1];
      var h = a.z + n[o + 2];
      var p = n[o + 6] * 0.5;
      if (n[o + 4] > 0) {
        var m = e.game.world.getBlockID(Math.floor(u), Math.floor(l + p), Math.floor(h));
        if (d(m)) {
          n[o + 1] -= n[o + 4] * t;
          n[o + 4] = 0;
        }
      }
      if (n[o + 4] < 0) {
        var m = e.game.world.getBlockID(Math.floor(u), Math.floor(l - p), Math.floor(h));
        if (d(m)) {
          n[o + 1] -= n[o + 4] * t;
          n[o + 4] = 0;
        }
      }
      if (n[o + 3] > 0) {
        var m = e.game.world.getBlockID(Math.floor(u + p), Math.floor(l), Math.floor(h));
        if (d(m)) {
          n[o + 0] -= n[o + 3] * t;
          n[o + 3] = 0;
        }
      }
      if (n[o + 3] < 0) {
        var m = e.game.world.getBlockID(Math.floor(u - p), Math.floor(l), Math.floor(h));
        if (d(m)) {
          n[o + 0] -= n[o + 3] * t;
          n[o + 3] = 0;
        }
      }
      if (n[o + 5] > 0) {
        var m = e.game.world.getBlockID(Math.floor(u), Math.floor(l), Math.floor(h + p));
        if (d(m)) {
          n[o + 2] -= n[o + 5] * t;
          n[o + 5] = 0;
        }
      }
      if (n[o + 5] < 0) {
        var m = e.game.world.getBlockID(Math.floor(u), Math.floor(l), Math.floor(h - p));
        if (d(m)) {
          n[o + 2] -= n[o + 5] * t;
          n[o + 5] = 0;
        }
      }
      if (n[o + 4] == 0) {
        n[o + 3] *= r;
        n[o + 4] *= r;
        n[o + 5] *= r;
      }
      var g = n[o + 7] + t;
      if (g > n[o + 8]) {
        f(e, s);
        s--;
      } else {
        n[o + 7] = g;
        o += c;
      }
    }
  })(this, e);
  (function (e) {
    var t = e._positions;
    var n = e._data;
    var r = e._scene.activeCamera;
    var o = BABYLON.Matrix.Identity();
    BABYLON.Matrix.LookAtLHToRef(r.globalPosition, e.mesh.position, i.Up(), o);
    o.m[12] = o.m[13] = o.m[14] = 0;
    o.invert();
    var a = o.m;
    for (var s = e._alive, u = e._size0, l = e._size1 - u, h = 0; h < s; h++) {
      var f = h * c;
      var d = n[f + 7] / n[f + 8];
      var p = n[f + 6] * (u + l * d) / 2;
      var m = h * 12;
      for (var g = 0; g < 4; g++) {
        var _ = g === 1 || g === 2 ? p : -p;
        var v = g > 1 ? p : -p;
        var y = _ * a[3] + v * a[7] + a[15];
        t[m] = n[f] + (_ * a[0] + v * a[4]) / y;
        t[m + 1] = n[f + 1] + (_ * a[1] + v * a[5]) / y;
        t[m + 2] = n[f + 2] + (_ * a[2] + v * a[6]) / y;
        m += 3;
      }
    }
    e.mesh.updateVerticesData(BABYLON.VertexBuffer.PositionKind, t, false, false);
  })(this);
  if (this._updateColors) {
    (function (e) {
      for (var t = e._alive, i = e._data, n = e._colors, r = e._color0.r, o = e._color0.g, a = e._color0.b, s = e._color0.a, u = e._color1.r - r, l = e._color1.g - o, h = e._color1.b - a, f = e._color1.a - s, d = 0; d < t; d++) {
        var p = d * c;
        var m = i[p + 7] / i[p + 8];
        var g = r + u * m;
        var _ = o + l * m;
        var v = a + h * m;
        var y = s + f * m;
        var b = d * 16;
        for (var E = 0; E < 4; E++) {
          n[b] = g;
          n[b + 1] = _;
          n[b + 2] = v;
          n[b + 3] = y;
          b += 4;
        }
      }
      e.mesh.updateVerticesData(BABYLON.VertexBuffer.ColorKind, n, false, false);
    })(this);
  }
  this.mesh.subMeshes[0].indexCount = this._alive * 6;
  if (this._alive === 0 && this.rate === 0) {
    if (this.disposeOnEmpty) {
      this.dispose();
    } else if (this.stopOnEmpty) {
      this.stop();
    }
  }
};