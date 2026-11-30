var n = require("./bn.js");
var r = require("./brorand.js");
function o(e) {
  this.rand = e || new r.Rand();
}
module.exports = o;
o.create = function (e) {
  return new o(e);
};
o.prototype._randbelow = function (e) {
  var t = e.bitLength();
  var i = Math.ceil(t / 8);
  do {
    var r = new n(this.rand.generate(i));
  } while (r.cmp(e) >= 0);
  return r;
};
o.prototype._randrange = function (e, t) {
  var i = t.sub(e);
  return e.add(this._randbelow(i));
};
o.prototype.test = function (e, t, i) {
  var r = e.bitLength();
  var o = n.mont(e);
  var a = new n(1).toRed(o);
  t ||= Math.max(1, r / 48 | 0);
  for (var s = e.subn(1), c = 0; !s.testn(c); c++);
  var u = e.shrn(c);
  var l = s.toRed(o);
  for (; t > 0; t--) {
    var h = this._randrange(new n(2), s);
    if (i) {
      i(h);
    }
    var f = h.toRed(o).redPow(u);
    if (f.cmp(a) !== 0 && f.cmp(l) !== 0) {
      for (var d = 1; d < c; d++) {
        if ((f = f.redSqr()).cmp(a) === 0) {
          return false;
        }
        if (f.cmp(l) === 0) {
          break;
        }
      }
      if (d === c) {
        return false;
      }
    }
  }
  return true;
};
o.prototype.getDivisor = function (e, t) {
  var i = e.bitLength();
  var r = n.mont(e);
  var o = new n(1).toRed(r);
  t ||= Math.max(1, i / 48 | 0);
  for (var a = e.subn(1), s = 0; !a.testn(s); s++);
  var c = e.shrn(s);
  var u = a.toRed(r);
  for (; t > 0; t--) {
    var l = this._randrange(new n(2), a);
    var h = e.gcd(l);
    if (h.cmpn(1) !== 0) {
      return h;
    }
    var f = l.toRed(r).redPow(c);
    if (f.cmp(o) !== 0 && f.cmp(u) !== 0) {
      for (var d = 1; d < s; d++) {
        if ((f = f.redSqr()).cmp(o) === 0) {
          return f.fromRed().subn(1).gcd(e);
        }
        if (f.cmp(u) === 0) {
          break;
        }
      }
      if (d === s) {
        return (f = f.redSqr()).fromRed().subn(1).gcd(e);
      }
    }
  }
  return false;
};