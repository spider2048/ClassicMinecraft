function n(e) {
  return (n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
var r = require("./bn.js");
var o = require("./hmac-drbg.js");
var a = require("./elliptic.js");
var s = a.utils.assert;
var c = require("./elliptic-ec-key.js");
var u = require("./elliptic-ec-signature.js");
function l(e) {
  if (!(this instanceof l)) {
    return new l(e);
  }
  if (typeof e == "string") {
    s(a.curves.hasOwnProperty(e), "Unknown curve " + e);
    e = a.curves[e];
  }
  if (e instanceof a.curves.PresetCurve) {
    e = {
      curve: e
    };
  }
  this.curve = e.curve.curve;
  this.n = this.curve.n;
  this.nh = this.n.ushrn(1);
  this.g = this.curve.g;
  this.g = e.curve.g;
  this.g.precompute(e.curve.n.bitLength() + 1);
  this.hash = e.hash || e.curve.hash;
}
module.exports = l;
l.prototype.keyPair = function (e) {
  return new c(this, e);
};
l.prototype.keyFromPrivate = function (e, t) {
  return c.fromPrivate(this, e, t);
};
l.prototype.keyFromPublic = function (e, t) {
  return c.fromPublic(this, e, t);
};
l.prototype.genKeyPair = function (e) {
  e ||= {};
  var t = new o({
    hash: this.hash,
    pers: e.pers,
    persEnc: e.persEnc || "utf8",
    entropy: e.entropy || a.rand(this.hash.hmacStrength),
    entropyEnc: e.entropy && e.entropyEnc || "utf8",
    nonce: this.n.toArray()
  });
  var i = this.n.byteLength();
  var n = this.n.sub(new r(2));
  while (true) {
    var s = new r(t.generate(i));
    if (!(s.cmp(n) > 0)) {
      s.iaddn(1);
      return this.keyFromPrivate(s);
    }
  }
};
l.prototype._truncateToN = function (e, t) {
  var i = e.byteLength() * 8 - this.n.bitLength();
  if (i > 0) {
    e = e.ushrn(i);
  }
  if (!t && e.cmp(this.n) >= 0) {
    return e.sub(this.n);
  } else {
    return e;
  }
};
l.prototype.sign = function (e, t, i, a) {
  if (n(i) === "object") {
    a = i;
    i = null;
  }
  a ||= {};
  t = this.keyFromPrivate(t, i);
  e = this._truncateToN(new r(e, 16));
  var s = this.n.byteLength();
  var c = t.getPrivate().toArray("be", s);
  var l = e.toArray("be", s);
  var h = new o({
    hash: this.hash,
    entropy: c,
    nonce: l,
    pers: a.pers,
    persEnc: a.persEnc || "utf8"
  });
  var f = this.n.sub(new r(1));
  for (var d = 0;; d++) {
    var p = a.k ? a.k(d) : new r(h.generate(this.n.byteLength()));
    if (!((p = this._truncateToN(p, true)).cmpn(1) <= 0) && !(p.cmp(f) >= 0)) {
      var m = this.g.mul(p);
      if (!m.isInfinity()) {
        var g = m.getX();
        var _ = g.umod(this.n);
        if (_.cmpn(0) !== 0) {
          var v = p.invm(this.n).mul(_.mul(t.getPrivate()).iadd(e));
          if ((v = v.umod(this.n)).cmpn(0) !== 0) {
            var y = (m.getY().isOdd() ? 1 : 0) | (g.cmp(_) !== 0 ? 2 : 0);
            if (a.canonical && v.cmp(this.nh) > 0) {
              v = this.n.sub(v);
              y ^= 1;
            }
            return new u({
              r: _,
              s: v,
              recoveryParam: y
            });
          }
        }
      }
    }
  }
};
l.prototype.verify = function (e, t, i, n) {
  e = this._truncateToN(new r(e, 16));
  i = this.keyFromPublic(i, n);
  var o = (t = new u(t, "hex")).r;
  var a = t.s;
  if (o.cmpn(1) < 0 || o.cmp(this.n) >= 0) {
    return false;
  }
  if (a.cmpn(1) < 0 || a.cmp(this.n) >= 0) {
    return false;
  }
  var s;
  var c = a.invm(this.n);
  var l = c.mul(e).umod(this.n);
  var h = c.mul(o).umod(this.n);
  if (this.curve._maxwellTrick) {
    return !(s = this.g.jmulAdd(l, i.getPublic(), h)).isInfinity() && s.eqXToP(o);
  } else {
    return !(s = this.g.mulAdd(l, i.getPublic(), h)).isInfinity() && s.getX().umod(this.n).cmp(o) === 0;
  }
};
l.prototype.recoverPubKey = function (e, t, i, n) {
  s((i & 3) === i, "The recovery param is more than two bits");
  t = new u(t, n);
  var o = this.n;
  var a = new r(e);
  var c = t.r;
  var l = t.s;
  var h = i & 1;
  var f = i >> 1;
  if (c.cmp(this.curve.p.umod(this.curve.n)) >= 0 && f) {
    throw new Error("Unable to find sencond key candinate");
  }
  c = f ? this.curve.pointFromX(c.add(this.curve.n), h) : this.curve.pointFromX(c, h);
  var d = t.r.invm(o);
  var p = o.sub(a).mul(d).umod(o);
  var m = l.mul(d).umod(o);
  return this.g.mulAdd(p, c, m);
};
l.prototype.getKeyRecoveryParam = function (e, t, i, n) {
  if ((t = new u(t, n)).recoveryParam !== null) {
    return t.recoveryParam;
  }
  for (var r = 0; r < 4; r++) {
    var o;
    try {
      o = this.recoverPubKey(e, t, r);
    } catch (e) {
      continue;
    }
    if (o.eq(i)) {
      return r;
    }
  }
  throw new Error("Unable to find valid recovery factor");
};