var n = exports;
var r = require("./bn.js");
var o = require("./minimalistic-assert.js");
var a = require("./minimalistic-crypto-utils.js");
n.assert = o;
n.toArray = a.toArray;
n.zero2 = a.zero2;
n.toHex = a.toHex;
n.encode = a.encode;
n.getNAF = function (e, t) {
  var i = [];
  var n = 1 << t + 1;
  for (var r = e.clone(); r.cmpn(1) >= 0;) {
    var o;
    if (r.isOdd()) {
      var a = r.andln(n - 1);
      o = a > (n >> 1) - 1 ? (n >> 1) - a : a;
      r.isubn(o);
    } else {
      o = 0;
    }
    i.push(o);
    for (var s = r.cmpn(0) !== 0 && r.andln(n - 1) === 0 ? t + 1 : 1, c = 1; c < s; c++) {
      i.push(0);
    }
    r.iushrn(s);
  }
  return i;
};
n.getJSF = function (e, t) {
  var i = [[], []];
  e = e.clone();
  t = t.clone();
  for (var n = 0, r = 0; e.cmpn(-n) > 0 || t.cmpn(-r) > 0;) {
    var o;
    var a;
    var s;
    var c = e.andln(3) + n & 3;
    var u = t.andln(3) + r & 3;
    if (c === 3) {
      c = -1;
    }
    if (u === 3) {
      u = -1;
    }
    o = (c & 1) == 0 ? 0 : (s = e.andln(7) + n & 7) != 3 && s !== 5 || u !== 2 ? c : -c;
    i[0].push(o);
    a = (u & 1) == 0 ? 0 : (s = t.andln(7) + r & 7) != 3 && s !== 5 || c !== 2 ? u : -u;
    i[1].push(a);
    if (n * 2 === o + 1) {
      n = 1 - n;
    }
    if (r * 2 === a + 1) {
      r = 1 - r;
    }
    e.iushrn(1);
    t.iushrn(1);
  }
  return i;
};
n.cachedProperty = function (e, t, i) {
  var n = "_" + t;
  e.prototype[t] = function () {
    if (this[n] !== undefined) {
      return this[n];
    } else {
      return this[n] = i.call(this);
    }
  };
};
n.parseBytes = function (e) {
  if (typeof e == "string") {
    return n.toArray(e, "hex");
  } else {
    return e;
  }
};
n.intFromLE = function (e) {
  return new r(e, "hex", "le");
};