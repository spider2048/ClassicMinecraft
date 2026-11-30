var n = require("./hash-js-utils.js");
var r = require("./hash-js-common.js");
var o = require("./hash-js-sha-common.js");
var a = n.rotl32;
var s = n.sum32;
var c = n.sum32_5;
var u = o.ft_1;
var l = r.BlockHash;
var h = [1518500249, 1859775393, 2400959708, 3395469782];
function f() {
  if (!(this instanceof f)) {
    return new f();
  }
  l.call(this);
  this.h = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
  this.W = new Array(80);
}
n.inherits(f, l);
module.exports = f;
f.blockSize = 512;
f.outSize = 160;
f.hmacStrength = 80;
f.padLength = 64;
f.prototype._update = function (e, t) {
  var i = this.W;
  for (var n = 0; n < 16; n++) {
    i[n] = e[t + n];
  }
  for (; n < i.length; n++) {
    i[n] = a(i[n - 3] ^ i[n - 8] ^ i[n - 14] ^ i[n - 16], 1);
  }
  var r = this.h[0];
  var o = this.h[1];
  var l = this.h[2];
  var f = this.h[3];
  var d = this.h[4];
  for (n = 0; n < i.length; n++) {
    var p = ~~(n / 20);
    var m = c(a(r, 5), u(p, o, l, f), d, i[n], h[p]);
    d = f;
    f = l;
    l = a(o, 30);
    o = r;
    r = m;
  }
  this.h[0] = s(this.h[0], r);
  this.h[1] = s(this.h[1], o);
  this.h[2] = s(this.h[2], l);
  this.h[3] = s(this.h[3], f);
  this.h[4] = s(this.h[4], d);
};
f.prototype._digest = function (e) {
  if (e === "hex") {
    return n.toHex32(this.h, "big");
  } else {
    return n.split32(this.h, "big");
  }
};