var n = require("./randombytes-browser.js");
module.exports = v;
v.simpleSieve = g;
v.fermatTest = _;
var r = require("./bn.js");
var o = new r(24);
var a = new (require("./miller-rabin.js"))();
var s = new r(1);
var c = new r(2);
var u = new r(5);
new r(16);
new r(8);
var l = new r(10);
var h = new r(3);
new r(7);
var f = new r(11);
var d = new r(4);
new r(12);
var p = null;
function m() {
  if (p !== null) {
    return p;
  }
  var e = [];
  e[0] = 2;
  var t = 1;
  for (var i = 3; i < 1048576; i += 2) {
    for (var n = Math.ceil(Math.sqrt(i)), r = 0; r < t && e[r] <= n && i % e[r] != 0; r++);
    if (t === r || !(e[r] <= n)) {
      e[t++] = i;
    }
  }
  p = e;
  return e;
}
function g(e) {
  for (var t = m(), i = 0; i < t.length; i++) {
    if (e.modn(t[i]) === 0) {
      return e.cmpn(t[i]) === 0;
    }
  }
  return true;
}
function _(e) {
  var t = r.mont(e);
  return c.toRed(t).redPow(e.subn(1)).fromRed().cmpn(1) === 0;
}
function v(e, t) {
  if (e < 16) {
    return new r(t === 2 || t === 5 ? [140, 123] : [140, 39]);
  }
  var i;
  var p;
  for (t = new r(t);;) {
    for (i = new r(n(Math.ceil(e / 8))); i.bitLength() > e;) {
      i.ishrn(1);
    }
    if (i.isEven()) {
      i.iadd(s);
    }
    if (!i.testn(1)) {
      i.iadd(c);
    }
    if (t.cmp(c)) {
      if (!t.cmp(u)) {
        while (i.mod(l).cmp(h)) {
          i.iadd(d);
        }
      }
    } else {
      while (i.mod(o).cmp(f)) {
        i.iadd(d);
      }
    }
    if (g(p = i.shrn(1)) && g(i) && _(p) && _(i) && a.test(p) && a.test(i)) {
      return i;
    }
  }
}