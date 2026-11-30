var t = require("./buffer-browser.js").Buffer;
var n = require("./bn.js");
var r = require("./elliptic.js").ec;
var o = require("./parse-asn1-index.js");
var a = require("./browserify-sign-curves.js");
function s(e, t) {
  if (e.cmpn(0) <= 0) {
    throw new Error("invalid sig");
  }
  if (e.cmp(t) >= t) {
    throw new Error("invalid sig");
  }
}
module.exports = function (e, i, c, u, l) {
  var h = o(c);
  if (h.type === "ec") {
    if (u !== "ecdsa" && u !== "ecdsa/rsa") {
      throw new Error("wrong public key type");
    }
    return function (e, t, i) {
      var n = a[i.data.algorithm.curve.join(".")];
      if (!n) {
        throw new Error("unknown curve " + i.data.algorithm.curve.join("."));
      }
      var o = new r(n);
      var s = i.data.subjectPrivateKey.data;
      return o.verify(t, e, s);
    }(e, i, h);
  }
  if (h.type === "dsa") {
    if (u !== "dsa") {
      throw new Error("wrong public key type");
    }
    return function (e, t, i) {
      var r = i.data.p;
      var a = i.data.q;
      var c = i.data.g;
      var u = i.data.pub_key;
      var l = o.signature.decode(e, "der");
      var h = l.s;
      var f = l.r;
      s(h, a);
      s(f, a);
      var d = n.mont(r);
      var p = h.invm(a);
      return c.toRed(d).redPow(new n(t).mul(p).mod(a)).fromRed().mul(u.toRed(d).redPow(f.mul(p).mod(a)).fromRed()).mod(r).mod(a).cmp(f) === 0;
    }(e, i, h);
  }
  if (u !== "rsa" && u !== "ecdsa/rsa") {
    throw new Error("wrong public key type");
  }
  i = t.concat([l, i]);
  for (var f = h.modulus.byteLength(), d = [1], p = 0; i.length + d.length + 2 < f;) {
    d.push(255);
    p++;
  }
  d.push(0);
  for (var m = -1; ++m < i.length;) {
    d.push(i[m]);
  }
  d = new t(d);
  var g = n.mont(h.modulus);
  e = (e = new n(e).toRed(g)).redPow(new n(h.publicExponent));
  e = new t(e.fromRed().toArray());
  var _ = p < 8 ? 1 : 0;
  f = Math.min(e.length, d.length);
  if (e.length !== d.length) {
    _ = 1;
  }
  m = -1;
  while (++m < f) {
    _ |= e[m] ^ d[m];
  }
  return _ === 0;
};