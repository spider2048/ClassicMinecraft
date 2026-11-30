var t = require("./buffer-browser.js").Buffer;
var n = require("./create-hmac-browser.js");
var r = require("./browserify-rsa.js");
var o = require("./elliptic.js").ec;
var a = require("./bn.js");
var s = require("./parse-asn1-index.js");
var c = require("./browserify-sign-curves.js");
function u(e, i, r, o) {
  if ((e = new t(e.toArray())).length < i.byteLength()) {
    var a = new t(i.byteLength() - e.length);
    a.fill(0);
    e = t.concat([a, e]);
  }
  var s = r.length;
  var c = function (e, i) {
    e = (e = l(e, i)).mod(i);
    var n = new t(e.toArray());
    if (n.length < i.byteLength()) {
      var r = new t(i.byteLength() - n.length);
      r.fill(0);
      n = t.concat([r, n]);
    }
    return n;
  }(r, i);
  var u = new t(s);
  u.fill(1);
  var h = new t(s);
  h.fill(0);
  h = n(o, h).update(u).update(new t([0])).update(e).update(c).digest();
  u = n(o, h).update(u).digest();
  return {
    k: h = n(o, h).update(u).update(new t([1])).update(e).update(c).digest(),
    v: u = n(o, h).update(u).digest()
  };
}
function l(e, t) {
  var i = new a(e);
  var n = (e.length << 3) - t.bitLength();
  if (n > 0) {
    i.ishrn(n);
  }
  return i;
}
function h(e, i, r) {
  var o;
  var a;
  do {
    for (o = new t(0); o.length * 8 < e.bitLength();) {
      i.v = n(r, i.k).update(i.v).digest();
      o = t.concat([o, i.v]);
    }
    a = l(o, e);
    i.k = n(r, i.k).update(i.v).update(new t([0])).digest();
    i.v = n(r, i.k).update(i.v).digest();
  } while (a.cmp(e) !== -1);
  return a;
}
function f(e, t, i, n) {
  return e.toRed(a.mont(i)).redPow(t).fromRed().mod(n);
}
module.exports = function (e, i, n, d, p) {
  var m = s(i);
  if (m.curve) {
    if (d !== "ecdsa" && d !== "ecdsa/rsa") {
      throw new Error("wrong private key type");
    }
    return function (e, i) {
      var n = c[i.curve.join(".")];
      if (!n) {
        throw new Error("unknown curve " + i.curve.join("."));
      }
      var r = new o(n).keyFromPrivate(i.privateKey).sign(e);
      return new t(r.toDER());
    }(e, m);
  }
  if (m.type === "dsa") {
    if (d !== "dsa") {
      throw new Error("wrong private key type");
    }
    return function (e, i, n) {
      var r;
      var o = i.params.priv_key;
      var s = i.params.p;
      var c = i.params.q;
      var d = i.params.g;
      for (var p = new a(0), m = l(e, c).mod(c), g = false, _ = u(o, c, e, n); g === false;) {
        r = h(c, _, n);
        p = f(d, r, s, c);
        if ((g = r.invm(c).imul(m.add(o.mul(p))).mod(c)).cmpn(0) === 0) {
          g = false;
          p = new a(0);
        }
      }
      return function (e, i) {
        e = e.toArray();
        i = i.toArray();
        if (e[0] & 128) {
          e = [0].concat(e);
        }
        if (i[0] & 128) {
          i = [0].concat(i);
        }
        var n = [48, e.length + i.length + 4, 2, e.length];
        n = n.concat(e, [2, i.length], i);
        return new t(n);
      }(p, g);
    }(e, m, n);
  }
  if (d !== "rsa" && d !== "ecdsa/rsa") {
    throw new Error("wrong private key type");
  }
  e = t.concat([p, e]);
  for (var g = m.modulus.byteLength(), _ = [0, 1]; e.length + _.length + 1 < g;) {
    _.push(255);
  }
  _.push(0);
  for (var v = -1; ++v < e.length;) {
    _.push(e[v]);
  }
  return r(_, m);
};
module.exports.getKey = u;
module.exports.makeKey = h;