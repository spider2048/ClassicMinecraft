var t = require("./buffer-browser.js").Buffer;
var n = require("./bn.js");
var r = require("./randombytes-browser.js");
function o(e, i) {
  var r = function (e) {
    var t = a(e);
    return {
      blinder: t.toRed(n.mont(e.modulus)).redPow(new n(e.publicExponent)).fromRed(),
      unblinder: t.invm(e.modulus)
    };
  }(i);
  var o = i.modulus.byteLength();
  n.mont(i.modulus);
  var s = new n(e).mul(r.blinder).umod(i.modulus);
  var c = s.toRed(n.mont(i.prime1));
  var u = s.toRed(n.mont(i.prime2));
  var l = i.coefficient;
  var h = i.prime1;
  var f = i.prime2;
  var d = c.redPow(i.exponent1);
  var p = u.redPow(i.exponent2);
  d = d.fromRed();
  p = p.fromRed();
  var m = d.isub(p).imul(l).umod(h);
  m.imul(f);
  p.iadd(m);
  return new t(p.imul(r.unblinder).umod(i.modulus).toArray(false, o));
}
function a(e) {
  var t = e.modulus.byteLength();
  for (var i = new n(r(t)); i.cmp(e.modulus) >= 0 || !i.umod(e.prime1) || !i.umod(e.prime2);) {
    i = new n(r(t));
  }
  return i;
}
module.exports = o;
o.getr = a;