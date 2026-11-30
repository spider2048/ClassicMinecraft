var n = require("./hash-js-utils.js");
var r = require("./hash-js-common.js");
var o = require("./hash-js-sha-common.js");
var a = require("./minimalistic-assert.js");
var s = n.sum32;
var c = n.sum32_4;
var u = n.sum32_5;
var l = o.ch32;
var h = o.maj32;
var f = o.s0_256;
var d = o.s1_256;
var p = o.g0_256;
var m = o.g1_256;
var g = r.BlockHash;
var _ = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
function v() {
  if (!(this instanceof v)) {
    return new v();
  }
  g.call(this);
  this.h = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225];
  this.k = _;
  this.W = new Array(64);
}
n.inherits(v, g);
module.exports = v;
v.blockSize = 512;
v.outSize = 256;
v.hmacStrength = 192;
v.padLength = 64;
v.prototype._update = function (e, t) {
  var i = this.W;
  for (var n = 0; n < 16; n++) {
    i[n] = e[t + n];
  }
  for (; n < i.length; n++) {
    i[n] = c(m(i[n - 2]), i[n - 7], p(i[n - 15]), i[n - 16]);
  }
  var r = this.h[0];
  var o = this.h[1];
  var g = this.h[2];
  var _ = this.h[3];
  var v = this.h[4];
  var y = this.h[5];
  var b = this.h[6];
  var E = this.h[7];
  a(this.k.length === i.length);
  n = 0;
  for (; n < i.length; n++) {
    var T = u(E, d(v), l(v, y, b), this.k[n], i[n]);
    var A = s(f(r), h(r, o, g));
    E = b;
    b = y;
    y = v;
    v = s(_, T);
    _ = g;
    g = o;
    o = r;
    r = s(T, A);
  }
  this.h[0] = s(this.h[0], r);
  this.h[1] = s(this.h[1], o);
  this.h[2] = s(this.h[2], g);
  this.h[3] = s(this.h[3], _);
  this.h[4] = s(this.h[4], v);
  this.h[5] = s(this.h[5], y);
  this.h[6] = s(this.h[6], b);
  this.h[7] = s(this.h[7], E);
};
v.prototype._digest = function (e) {
  if (e === "hex") {
    return n.toHex32(this.h, "big");
  } else {
    return n.split32(this.h, "big");
  }
};