var n = require("./extend-3.0.2.js");
var r = require("./aabb-3d-2.js");
var o = require("./gl-matrix-vec3.js");
var a = require("./voxel-aabb-sweep.js");
var s = require("./voxel-physics-rigid-body.js");
module.exports = function (e, t, i) {
  return new u(e, t, i);
};
var c = {
  gravity: [0, -10, 0],
  airFriction: 0.995,
  minBounceImpulse: 0.5,
  fluidDensity: 1.2,
  fluidDrag: 4
};
function u(e, t, i) {
  e = n({}, c, e);
  this.gravity = e.gravity;
  this.airFriction = e.airFriction;
  this.fluidDensity = e.fluidDensity;
  this.fluidDrag = e.fluidDrag;
  this.minBounceImpulse = e.minBounceImpulse;
  this.bodies = [];
  this.testSolid = t;
  this.testFluid = i;
}
u.prototype.addBody = function (e, t, i, n, o, a) {
  e = e || new r([0, 0, 0], [1, 1, 1]);
  if (t === undefined) {
    t = 1;
  }
  if (i === undefined) {
    i = 1;
  }
  if (n === undefined) {
    n = 0;
  }
  if (o === undefined) {
    o = 1;
  }
  var c = new s(e, t, i, n, o, a);
  this.bodies.push(c);
  return c;
};
u.prototype.removeBody = function (e) {
  var t = this.bodies.indexOf(e);
  if (!(t < 0)) {
    this.bodies.splice(t, 1);
    e.aabb = e.onCollide = null;
  }
};
var l = o.create();
var h = o.create();
var f = o.create();
var d = o.create();
var p = o.create();
var m = o.create();
var g = o.create();
function _(e, t, i, n) {
  o.set(n, 0, 0, 0);
  return a(e.testSolid, t, i, function (e, t, i, r) {
    n[t] = i;
    r[t] = 0;
  });
}
u.prototype.tick = function (e) {
  var t;
  var i;
  var n;
  var r;
  var a = S(0, o.squaredLength(this.gravity));
  e /= 1000;
  i = 0;
  r = this.bodies.length;
  for (; i < r; ++i) {
    t = this.bodies[i];
    o.copy(g, t.resting);
    if (!x(this, t, e, a || t.gravityMultiplier === 0)) {
      t._sleepFrameCount--;
      o.scale(h, t._forces, 1 / t.mass);
      o.scaleAndAdd(h, h, this.gravity, t.gravityMultiplier);
      o.scale(d, t._impulses, 1 / t.mass);
      o.add(t.velocity, t.velocity, d);
      o.scale(d, h, e);
      o.add(t.velocity, t.velocity, d);
      if (g[1] < 0) {
        var s = e * t.friction;
        o.scale(l, t.velocity, -1);
        l[1] = 0;
        var c = o.length(l);
        if (c > s) {
          o.scale(l, l, s / c);
          o.add(t.velocity, t.velocity, l);
        } else {
          t.velocity[0] = t.velocity[2] = 0;
        }
      } else {
        o.scale(t.velocity, t.velocity, this.airFriction);
      }
      o.scale(p, t.velocity, e);
      o.set(t._forces, 0, 0, 0);
      o.set(t._impulses, 0, 0, 0);
      if (t.autoStep) {
        C(v, t.aabb);
      }
      _(this, t.aabb, p, t.resting);
      if (t.autoStep) {
        A(this, t, v, p);
      }
      n = 0;
      for (; n < 3; ++n) {
        m[n] = 0;
        if (t.resting[n]) {
          if (!g[n]) {
            m[n] = -t.velocity[n];
          }
          t.velocity[n] = 0;
        }
      }
      var u = o.length(m);
      if (u > 0.001) {
        if (u > this.minBounceImpulse && t.restitution) {
          o.scale(m, m, t.restitution * t.mass);
          t.applyImpulse(m);
        }
        if (t.onCollide) {
          t.onCollide(m);
        }
      }
      var y = t.aabb;
      for (var b = Math.floor((y.base[0] + y.max[0]) / 2), E = Math.floor((y.base[2] + y.max[2]) / 2), T = Math.floor(y.base[1]), P = Math.floor(y.max[1]), R = 0, M = T; M <= P && this.testFluid(b, M, E); ++M) {
        ++R;
      }
      if (R > 0) {
        var O = (T + R - y.base[1]) / y.vec[1];
        if (O > 1) {
          O = 1;
        }
        var w = y.vec[0] * y.vec[1] * y.vec[2] * O;
        o.scale(f, this.gravity, -t.gravityMultiplier * this.fluidDensity * w);
        o.scale(l, t.velocity, -this.fluidDrag * O);
        o.add(f, f, l);
        t.applyForce(f);
        t.inFluid = true;
      } else {
        t.inFluid = false;
      }
      if (o.squaredLength(t.velocity) > 0.00001) {
        t._markActive();
      }
    }
  }
};
var v = new r([], []);
var y = o.create();
var b = o.create();
var E = o.create();
var T = o.create();
function A(e, t, i, n) {
  if (!(t.resting[1] >= 0) || t.inFluid) {
    var r = t.resting[0] !== 0;
    var s = t.resting[2] !== 0;
    if (r || s) {
      var c = Math.abs(n[0] / n[2]);
      if ((r || !(c > 4)) && (s || !(c < 0.25))) {
        o.add(b, i.base, n);
        var u = e.testSolid;
        a(u, i, n, function (e, t, i, n) {
          if (t !== 1) {
            return true;
          }
          n[t] = 0;
        });
        var l = t.aabb.base[1];
        var h = Math.floor(l + 1.001) - l;
        o.set(E, 0, h, 0);
        var f = false;
        a(u, i, E, function (e, t, i, n) {
          f = true;
          return true;
        });
        if (!f) {
          o.subtract(T, b, i.base);
          T[1] = 0;
          _(e, i, T, y);
          if ((!r || !!S(i.base[0], b[0])) && (!s || !!S(i.base[2], b[2]))) {
            C(t.aabb, i);
            t.resting[0] = y[0];
            t.resting[2] = y[2];
            if (t.onStep) {
              t.onStep();
            }
          }
        }
      }
    }
  }
}
function x(e, t, i, n) {
  if (t._sleepFrameCount > 0) {
    return false;
  }
  if (n) {
    return true;
  }
  var r = false;
  o.scale(d, e.gravity, i);
  a(e.testSolid, t.aabb, d, function () {
    r = true;
    return true;
  }, true);
  return r;
}
function S(e, t) {
  return Math.abs(e - t) < 0.00001;
}
function C(e, t) {
  for (var i = 0; i < 3; i++) {
    e.base[i] = t.base[i];
    e.max[i] = t.max[i];
    e.vec[i] = t.vec[i];
  }
}