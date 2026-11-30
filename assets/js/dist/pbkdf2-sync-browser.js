var n = require("./create-hash-md5-digest.js");
var r = require("./ripemd160.js");
var o = require("./sha.js-index.js");
var a = require("./pbkdf2-precondition.js");
var s = require("./pbkdf2-default-encoding.js");
var c = require("./safe-buffer.js").Buffer;
var u = c.alloc(128);
var l = {
  md5: 16,
  sha1: 20,
  sha224: 28,
  sha256: 32,
  sha384: 48,
  sha512: 64,
  rmd160: 20,
  ripemd160: 20
};
function h(e, t, i) {
  var a = function (e) {
    if (e === "rmd160" || e === "ripemd160") {
      return function (e) {
        return new r().update(e).digest();
      };
    } else if (e === "md5") {
      return n;
    } else {
      return function (t) {
        return o(e).update(t).digest();
      };
    }
  }(e);
  var s = e === "sha512" || e === "sha384" ? 128 : 64;
  if (t.length > s) {
    t = a(t);
  } else if (t.length < s) {
    t = c.concat([t, u], s);
  }
  var h = c.allocUnsafe(s + l[e]);
  var f = c.allocUnsafe(s + l[e]);
  for (var d = 0; d < s; d++) {
    h[d] = t[d] ^ 54;
    f[d] = t[d] ^ 92;
  }
  var p = c.allocUnsafe(s + i + 4);
  h.copy(p, 0, 0, s);
  this.ipad1 = p;
  this.ipad2 = h;
  this.opad = f;
  this.alg = e;
  this.blocksize = s;
  this.hash = a;
  this.size = l[e];
}
h.prototype.run = function (e, t) {
  e.copy(t, this.blocksize);
  this.hash(t).copy(this.opad, this.blocksize);
  return this.hash(this.opad);
};
module.exports = function (e, t, i, n, r) {
  a(e, t, i, n);
  if (!c.isBuffer(e)) {
    e = c.from(e, s);
  }
  if (!c.isBuffer(t)) {
    t = c.from(t, s);
  }
  var o = new h(r = r || "sha1", e, t.length);
  var u = c.allocUnsafe(n);
  var f = c.allocUnsafe(t.length + 4);
  t.copy(f, 0, 0, t.length);
  var d = 0;
  var p = l[r];
  for (var m = Math.ceil(n / p), g = 1; g <= m; g++) {
    f.writeUInt32BE(g, t.length);
    var _ = o.run(f, o.ipad1);
    var v = _;
    for (var y = 1; y < i; y++) {
      v = o.run(v, o.ipad2);
      for (var b = 0; b < p; b++) {
        _[b] ^= v[b];
      }
    }
    _.copy(u, d);
    d += p;
  }
  return u;
};