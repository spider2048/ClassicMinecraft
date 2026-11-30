module.exports = new function () {
  var e = new o();
  var t = new r();
  this.meshChunk = function (i, n, r, o, s, c, u) {
    a("start");
    var l;
    var h = i.noa;
    var f = [i.i * i.size, i.j * i.size, i.k * i.size];
    var d = i.array;
    var p = n || h.registry.getBlockFaceMaterialAccessor();
    var m = r || h.registry.getMaterialVertexColorAccessor();
    var g = s === undefined ? h.rendering.useAO : s;
    var _ = c || h.rendering.aoVals;
    var v = isNaN(u) ? h.rendering.revAoVal : u;
    var y = e.mesh(d, p, m, g, _, v, f);
    if (y.length) {
      l = t.build(i, y, o);
      a("built terrain");
    }
    a("end");
    return l || null;
  };
}();
function n(e) {
  this.id = e | 0;
  this.positions = [];
  this.indices = [];
  this.normals = [];
  this.colors = [];
  this.uvs = [];
}
function r() {
  var e;
  function t(e, t) {
    var i;
    var n = [];
    var r = [];
    var o = [];
    for (var a = Object.keys(e), s = null, c = 0; c < a.length; ++c) {
      var u = e[a[c]];
      if (t(u)) {
        n.push(u.positions.length);
        r.push(u.indices.length);
        o.push(u.id);
        if (s) {
          var l = s.positions.length / 3;
          s.positions = s.positions.concat(u.positions);
          s.normals = s.normals.concat(u.normals);
          s.colors = s.colors.concat(u.colors);
          s.uvs = s.uvs.concat(u.uvs);
          for (var h = 0, f = u.indices.length; h < f; ++h) {
            s.indices.push(u.indices[h] + l);
          }
          u.dispose();
          delete e[a[c]];
        } else {
          s = u;
          i = a[c];
        }
      }
    }
    return {
      mergedID: i,
      vertices: n,
      indices: r,
      matIDs: o
    };
  }
  function n(t, i, n, r, o) {
    var a = e.rendering.getScene();
    var s = new BABYLON.Mesh(i, a);
    var c = new BABYLON.VertexData();
    c.positions = t.positions;
    c.indices = t.indices;
    c.normals = t.normals;
    c.colors = t.colors;
    c.uvs = t.uvs;
    c.applyToMesh(s);
    t.dispose();
    if (n.length === 1) {
      s.material = n[0];
    } else {
      var u = new BABYLON.MultiMaterial("multimat " + i, a);
      s.subMeshes = [];
      c.positions.length;
      c.indices.length;
      var l = 0;
      var h = 0;
      for (var f = 0; f < n.length; f++) {
        u.subMaterials[f] = n[f];
        var d = new BABYLON.SubMesh(f, l, r[f], h, o[f], s);
        s.subMeshes[f] = d;
        l += r[f];
        h += o[f];
      }
      s.material = u;
    }
    return s;
  }
  this.build = function (i, r, a) {
    e = i.noa;
    t(r, function (t) {
      if (a) {
        return true;
      }
      var i = e.registry.getMaterialTexture(t.id);
      var n = e.registry.getMaterialData(t.id).alpha;
      return !i && !(n < 1) && undefined;
    });
    var s = t(r, function () {
      return true;
    });
    var c = n(r[s.mergedID], "chunk_" + i.id, s.matIDs.map(function (e) {
      return o(e, a);
    }), s.vertices, s.indices);
    var u = i.i * i.size;
    var l = i.j * i.size;
    var h = i.k * i.size;
    c.position.x = u;
    c.position.y = l;
    c.position.z = h;
    c.freezeWorldMatrix();
    c.freezeNormals();
    return c;
  };
  this.buildWithoutMultimats = function (i, r, a) {
    e = i.noa;
    t(r, function (t) {
      if (a) {
        return true;
      }
      var i = e.registry.getMaterialTexture(t.id);
      var n = e.registry.getMaterialData(t.id).alpha;
      return !i && !(n < 1) && undefined;
    });
    var s = null;
    for (var c = Object.keys(r), u = 0; u < c.length; ++u) {
      var l = r[c[u]];
      var h = l.id;
      var f = o(h, a);
      var d = n(l, "chunk_inner_" + i.id + " " + h, [f]);
      if (s) {
        d.parent = s;
      } else {
        s = d;
        var p = i.i * i.size;
        var m = i.j * i.size;
        var g = i.k * i.size;
        s.position.x = p;
        s.position.y = m;
        s.position.z = g;
      }
      d.freezeWorldMatrix();
      d.freezeNormals();
    }
    return s;
  };
  var r = {};
  function o(t, n) {
    if (n) {
      return e.rendering.flatMaterial;
    }
    var o = "terrain mat " + t;
    r[o] ||= function (t) {
      var n = e.registry.getMaterialTexture(t);
      var r = e.registry.getMaterialData(t);
      var o = r.alpha;
      if (!n && o == 1) {
        return e.rendering.flatMaterial;
      }
      var a = e.rendering.flatMaterial.clone("terrain" + t);
      if (n) {
        var s = e.rendering.getScene();
        var c = new BABYLON.Texture(n, s, true, false, BABYLON.Texture.NEAREST_SAMPLINGMODE);
        if (t == 12) {
          var u = require("./noa-lava-dynamic-texture.js")(e);
          c = u.texture;
        }
        if (r.textureAlpha) {
          c.hasAlpha = true;
          a.diffuseTexture = c;
          if (t == 36) {
            if (e.waterTexture) {
              a.diffuseTexture = e.waterTexture;
            } else {
              var l = require("./noa-water-dynamic-texture.js")(e);
              a.diffuseTexture = l.texture;
            }
            a.useAlphaFromDiffuseTexture = true;
          }
          if (t == 34 || t == 36) {
            a.backFaceCulling = false;
          }
        } else {
          a.ambientTexture = c;
          if (t == 12) {
            a.backFaceCulling = false;
          }
        }
      }
      if (r.alpha < 1) {
        a.alpha = r.alpha;
      }
      return a;
    }(t);
    return r[o];
  }
}
function o() {
  var e = require("./noa-chunk-constants.js");
  var t = e.ID_MASK;
  e.VAR_MASK;
  var r = e.SOLID_BIT;
  var o = e.OPAQUE_BIT;
  var s = e.OBJECT_BIT;
  var c = new Int16Array(256);
  var u = new Uint16Array(256);
  function l(e, i, n, r, o, a) {
    for (var s = n.shape[1], l = c, h = u, d = 0, p = n.data, m = n.index(e - 1, 0, 0), g = n.stride[0], _ = n.stride[1], v = n.stride[2], y = 0; y < s; ++y) {
      var b = m;
      m += v;
      for (var E = 0; E < s; E++, d++, b += _) {
        var T = p[b];
        var A = p[b + g];
        var x = f(T, A, E, y);
        if (x) {
          l[d] = x > 0 ? r(T & t, i * 2) : -r(A & t, i * 2 + 1);
          if (l[d] != 0) {
            var S = a[0] + e + x;
            var C = a[1] + E;
            var P = a[2] + y;
            if (i == 1) {
              S = a[0] + y;
              C = a[1] + e + x;
              P = a[2] + E;
            }
            if (i == 2) {
              S = a[0] + E;
              C = a[1] + y;
              P = a[2] + e + x;
            }
            if (i == 0 && x > 0) {
              S -= 1;
            }
            if (i == 1 && x > 0) {
              C -= 1;
            }
            if (i == 2 && x > 0) {
              P -= 1;
            }
            if (noa.getBrightness(S, C, P) < 1) {
              l[d] += x * 512;
            }
          }
          if (o) {
            var R = x > 0 ? e : e - 1;
            var M = x > 0 ? e - 1 : e;
            h[d] = o(n, R, M, E, y);
          }
        }
      }
    }
  }
  this.mesh = function (e, t, i, n, r, o, s) {
    var h;
    var f = [];
    var p = n && o === r[0];
    if (n) {
      h = p ? v : y;
    }
    for (var m = 0; m < 3; ++m) {
      var g = (m + 1) % 3;
      var _ = (m + 2) % 3;
      var b = e.transpose(m, g, _).lo(1, 1, 1).hi(e.shape[m] - 2, e.shape[g] - 2, e.shape[_] - 2);
      var E = b.shape[0] - 1;
      var T = b.shape[1];
      var A = b.shape[2];
      if (c.length < T * A) {
        c = new Int16Array(T * A);
        u = new Uint16Array(T * A);
      }
      for (var x = 0; x <= E; ++x) {
        l(x, m, b, t, h, s);
        a("built masks");
        d(x, m, g, _, T, A, n, f, i, r, o, s);
        a("build submeshes");
      }
    }
    return f;
  };
  var h = require("./noa-hash-function.js");
  function f(e, t, i, n) {
    var r = e & o;
    var a = t & o;
    if (r && a) {
      return 0;
    }
    if (r) {
      return 1;
    }
    if (a) {
      return -1;
    }
    if (e === 7 && t === 32809) {
      return 0;
    }
    if (t === 7 && e === 32809) {
      return 0;
    }
    if (t === 0 || t & s) {
      return 1;
    }
    if (e === 0 || e & s) {
      return -1;
    }
    if (t === 40 || t & s) {
      return 1;
    }
    if (e === 40 || e & s) {
      return -1;
    }
    var c = 0;
    if (e == 8206) {
      c = 1;
    }
    if (t == 8206) {
      c = -1;
    }
    if (e == 7) {
      c = 1;
    }
    if (t == 7) {
      c = -1;
    }
    if (e == 7 && t == 7) {
      c = 0;
    }
    if (e == 7 && t == 8206) {
      c = -1;
    }
    if (e == 8206 && t == 7) {
      c = 1;
    }
    if (e == 7 && t == 8215) {
      c = -1;
    }
    if (e == 8215 && t == 7) {
      c = 1;
    }
    if (e == 17 && t == 8206) {
      c = 1;
    }
    if (e == 8206 && t == 17) {
      c = -1;
    }
    if (e == 17 && t == 8215) {
      c = 1;
    }
    if (e == 8215 && t == 17) {
      c = -1;
    }
    if (e == 8206 && t == 8206) {
      c = 1;
      if (h(i, n) > 0.5) {
        c = -1;
      }
    }
    return c;
  }
  function d(e, t, i, r, o, a, s, l, h, f, d, v) {
    var y = 0;
    var b = c;
    var E = u;
    var T = s ? p : m;
    var A = s ? _ : g;
    for (var x = 0; x < a; ++x) {
      for (var S = 1, C = 1, P = 0; P < o; P += S, y += S) {
        var R = b[y];
        if (R) {
          var M = E[y];
          for (S = 1; S < o - P && T(y + S, b, R, E, M); ++S);
          e: for (C = 1; C < a - x; ++C) {
            for (var O = 0; O < S; ++O) {
              if (!T(y + O + C * o, b, R, E, M)) {
                break e;
              }
            }
          }
          var w = b[y];
          if (w >= 512) {
            w -= 512;
          }
          if (w <= -512) {
            w += 512;
          }
          var I = Math.abs(w);
          l[I] ||= new n(I);
          var D = l[I];
          var L = D.colors;
          var F = h(I);
          F[0] = 1;
          F[1] = 1;
          F[2] = 1;
          if (w != R) {
            F[0] = 0.6;
            F[1] = 0.6;
            F[2] = 0.6;
          }
          var B = A(L, F, M, f, d);
          var N = 0;
          if ((I == 36 || I == 12) && t == 1 && w > 0) {
            N = 0.07;
          }
          var k = [0, 0, 0];
          k[t] = e;
          k[i] = P;
          k[r] = x;
          var U = [0, 0, 0];
          U[i] = S;
          var V = [0, 0, 0];
          V[r] = C;
          var G = D.positions;
          G.push(k[0], k[1] - N, k[2], k[0] + U[0], k[1] + U[1] - N, k[2] + U[2], k[0] + U[0] + V[0], k[1] + U[1] + V[1] - N, k[2] + U[2] + V[2], k[0] + V[0], k[1] + V[1] - N, k[2] + V[2]);
          var z = R > 0 ? 1 : -1;
          if (t === 2) {
            D.uvs.push(0, C, -z * S, C, -z * S, 0, 0, 0);
          } else {
            D.uvs.push(0, S, 0, 0, z * C, 0, z * C, S);
          }
          var j = G.length / 3 - 4;
          if (R < 0) {
            if (B) {
              D.indices.push(j, j + 1, j + 2, j, j + 2, j + 3);
            } else {
              D.indices.push(j + 1, j + 2, j + 3, j, j + 1, j + 3);
            }
          } else if (B) {
            D.indices.push(j, j + 2, j + 1, j, j + 3, j + 2);
          } else {
            D.indices.push(j + 3, j + 1, j, j + 3, j + 2, j + 1);
          }
          var H = t === 0 ? z : 0;
          var W = t === 1 ? z : 0;
          var X = t === 2 ? z : 0;
          D.normals.push(H, W, X, H, W, X, H, W, X, H, W, X);
          for (var Y = 0; Y < C; ++Y) {
            for (var K = 0; K < S; ++K) {
              b[y + K + Y * o] = 0;
            }
          }
        } else {
          S = 1;
        }
      }
    }
  }
  function p(e, t, i, n, r) {
    return i === t[e] && r === n[e];
  }
  function m(e, t, i, n, r) {
    return i === t[e];
  }
  function g(e, t, i, n, r) {
    e.push(t[0], t[1], t[2], 1);
    e.push(t[0], t[1], t[2], 1);
    e.push(t[0], t[1], t[2], 1);
    e.push(t[0], t[1], t[2], 1);
    return true;
  }
  function _(e, t, i, n, r) {
    var o = b(i, 0, 0);
    var a = b(i, 1, 0);
    var s = b(i, 1, 1);
    var c = b(i, 0, 1);
    E(e, t, o, n, r);
    E(e, t, a, n, r);
    E(e, t, s, n, r);
    E(e, t, c, n, r);
    if (o === s) {
      return c !== a || c == 2;
    } else {
      return c !== a && o + s > c + a;
    }
  }
  function v(e, t, i, n, o) {
    var a = 1;
    var s = 1;
    var c = 1;
    var u = 1;
    var l = r;
    var h = l & e.get(t, n, o);
    if (e.get(t, n + 1, o) & l) {
      ++c;
      ++u;
    }
    if (e.get(t, n - 1, o) & l) {
      ++a;
      ++s;
    }
    if (e.get(t, n, o + 1) & l) {
      ++s;
      ++u;
    }
    if (e.get(t, n, o - 1) & l) {
      ++a;
      ++c;
    }
    if (h) {
      u = u == 3 || e.get(t, n + 1, o + 1) & l ? 3 : 2;
      s = s == 3 || e.get(t, n - 1, o + 1) & l ? 3 : 2;
      c = c == 3 || e.get(t, n + 1, o - 1) & l ? 3 : 2;
      a = a == 3 || e.get(t, n - 1, o - 1) & l ? 3 : 2;
    } else {
      if (u === 1 && e.get(t, n + 1, o + 1) & l) {
        u = 2;
      }
      if (s === 1 && e.get(t, n - 1, o + 1) & l) {
        s = 2;
      }
      if (c === 1 && e.get(t, n + 1, o - 1) & l) {
        c = 2;
      }
      if (a === 1 && e.get(t, n - 1, o - 1) & l) {
        a = 2;
      }
    }
    return u << 6 | c << 4 | s << 2 | a;
  }
  function y(e, t, i, n, o) {
    var a = 1;
    var s = 1;
    var c = 1;
    var u = 1;
    var l = r;
    var h = l & e.get(t, n, o);
    if (e.get(t, n + 1, o) & l) {
      ++c;
      ++u;
    }
    if (e.get(t, n - 1, o) & l) {
      ++a;
      ++s;
    }
    if (e.get(t, n, o + 1) & l) {
      ++s;
      ++u;
    }
    if (e.get(t, n, o - 1) & l) {
      ++a;
      ++c;
    }
    if (h) {
      u = u == 3 || e.get(t, n + 1, o + 1) & l ? 3 : 2;
      s = s == 3 || e.get(t, n - 1, o + 1) & l ? 3 : 2;
      c = c == 3 || e.get(t, n + 1, o - 1) & l ? 3 : 2;
      a = a == 3 || e.get(t, n - 1, o - 1) & l ? 3 : 2;
    } else {
      if (u === 1) {
        if (e.get(t, n + 1, o + 1) & l) {
          u = 2;
        } else if (!(e.get(i, n, o + 1) & l) || !(e.get(i, n + 1, o) & l) || !(e.get(i, n + 1, o + 1) & l)) {
          u = 0;
        }
      }
      if (c === 1) {
        if (e.get(t, n + 1, o - 1) & l) {
          c = 2;
        } else if (!(e.get(i, n, o - 1) & l) || !(e.get(i, n + 1, o) & l) || !(e.get(i, n + 1, o - 1) & l)) {
          c = 0;
        }
      }
      if (s === 1) {
        if (e.get(t, n - 1, o + 1) & l) {
          s = 2;
        } else if (!(e.get(i, n, o + 1) & l) || !(e.get(i, n - 1, o) & l) || !(e.get(i, n - 1, o + 1) & l)) {
          s = 0;
        }
      }
      if (a === 1) {
        if (e.get(t, n - 1, o - 1) & l) {
          a = 2;
        } else if (!(e.get(i, n, o - 1) & l) || !(e.get(i, n - 1, o) & l) || !(e.get(i, n - 1, o - 1) & l)) {
          a = 0;
        }
      }
    }
    return u << 6 | c << 4 | s << 2 | a;
  }
  function b(e, t, i) {
    return e >> (t ? i ? 6 : 4 : i ? 2 : 0) & 3;
  }
  function E(e, t, i, n, r) {
    var o = i === 0 ? r : n[i - 1];
    e.push(t[0] * o, t[1] * o, t[2] * o, 1);
  }
}
n.prototype.dispose = function () {
  this.positions = null;
  this.indices = null;
  this.normals = null;
  this.colors = null;
  this.uvs = null;
};
function a() {}