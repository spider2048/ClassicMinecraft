var n = require("./parse-asn1-index.js");
var r = require("./randombytes-browser.js");
var o = require("./create-hash-browser.js");
var a = require("./browserify-sign-mgf1.js");
var s = require("./browserify-sign-xor.js");
var c = require("./bn.js");
var u = require("./browserify-rsa-encrypt.js");
var l = require("./browserify-rsa.js");
var h = require("./safe-buffer.js").Buffer;
module.exports = function (e, t, i) {
  var f;
  f = e.padding ? e.padding : i ? 1 : 4;
  var d;
  var p = n(e);
  if (f === 4) {
    d = function (e, t) {
      var i = e.modulus.byteLength();
      var n = t.length;
      var u = o("sha1").update(h.alloc(0)).digest();
      var l = u.length;
      var f = l * 2;
      if (n > i - f - 2) {
        throw new Error("message too long");
      }
      var d = h.alloc(i - n - f - 2);
      var p = i - l - 1;
      var m = r(l);
      var g = s(h.concat([u, d, h.alloc(1, 1), t], p), a(m, p));
      var _ = s(m, a(g, l));
      return new c(h.concat([h.alloc(1), _, g], i));
    }(p, t);
  } else if (f === 1) {
    d = function (e, t, i) {
      var n;
      var o = t.length;
      var a = e.modulus.byteLength();
      if (o > a - 11) {
        throw new Error("message too long");
      }
      n = i ? h.alloc(a - o - 3, 255) : function (e) {
        var t;
        var i = h.allocUnsafe(e);
        var n = 0;
        var o = r(e * 2);
        var a = 0;
        while (n < e) {
          if (a === o.length) {
            o = r(e * 2);
            a = 0;
          }
          if (t = o[a++]) {
            i[n++] = t;
          }
        }
        return i;
      }(a - o - 3);
      return new c(h.concat([h.from([0, i ? 1 : 2]), n, h.alloc(1), t], a));
    }(p, t, i);
  } else {
    if (f !== 3) {
      throw new Error("unknown padding");
    }
    if ((d = new c(t)).cmp(p.modulus) >= 0) {
      throw new Error("data too long for modulus");
    }
  }
  if (i) {
    return l(d, p);
  } else {
    return u(d, p);
  }
};