var n = require("./core-js-_global.js");
var r = require("./core-js-_descriptors.js");
var o = require("./core-js-_library.js");
var a = require("./core-js-_typed.js");
var s = require("./core-js-_hide.js");
var c = require("./core-js-_redefine-all.js");
var u = require("./core-js-_fails.js");
var l = require("./core-js-_an-instance.js");
var h = require("./core-js-_to-integer.js");
var f = require("./core-js-_to-length.js");
var d = require("./core-js-_to-index.js");
var p = require("./core-js-_object-gopn.js").f;
var m = require("./core-js-_object-dp.js").f;
var g = require("./core-js-_array-fill.js");
var _ = require("./core-js-_set-to-string-tag.js");
var v = "prototype";
var y = "Wrong index!";
var b = n.ArrayBuffer;
var E = n.DataView;
var T = n.Math;
var A = n.RangeError;
var x = n.Infinity;
var S = b;
var C = T.abs;
var P = T.pow;
var R = T.floor;
var M = T.log;
var O = T.LN2;
var w = r ? "_b" : "buffer";
var I = r ? "_l" : "byteLength";
var D = r ? "_o" : "byteOffset";
function L(e, t, i) {
  var n;
  var r;
  var o;
  var a = new Array(i);
  var s = i * 8 - t - 1;
  var c = (1 << s) - 1;
  var u = c >> 1;
  var l = t === 23 ? P(2, -24) - P(2, -77) : 0;
  var h = 0;
  var f = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0;
  for ((e = C(e)) != e || e === x ? (r = e != e ? 1 : 0, n = c) : (n = R(M(e) / O), e * (o = P(2, -n)) < 1 && (n--, o *= 2), (e += n + u >= 1 ? l / o : l * P(2, 1 - u)) * o >= 2 && (n++, o /= 2), n + u >= c ? (r = 0, n = c) : n + u >= 1 ? (r = (e * o - 1) * P(2, t), n += u) : (r = e * P(2, u - 1) * P(2, t), n = 0)); t >= 8; t -= 8) {
    a[h++] = r & 255;
    r /= 256;
  }
  n = n << t | r;
  s += t;
  for (; s > 0; s -= 8) {
    a[h++] = n & 255;
    n /= 256;
  }
  a[--h] |= f * 128;
  return a;
}
function F(e, t, i) {
  var n;
  var r = i * 8 - t - 1;
  var o = (1 << r) - 1;
  var a = o >> 1;
  var s = r - 7;
  var c = i - 1;
  var u = e[c--];
  var l = u & 127;
  for (u >>= 7; s > 0; s -= 8) {
    l = l * 256 + e[c];
    c--;
  }
  n = l & (1 << -s) - 1;
  l >>= -s;
  s += t;
  for (; s > 0; s -= 8) {
    n = n * 256 + e[c];
    c--;
  }
  if (l === 0) {
    l = 1 - a;
  } else {
    if (l === o) {
      if (n) {
        return NaN;
      } else if (u) {
        return -x;
      } else {
        return x;
      }
    }
    n += P(2, t);
    l -= a;
  }
  return (u ? -1 : 1) * n * P(2, l - t);
}
function B(e) {
  return e[3] << 24 | e[2] << 16 | e[1] << 8 | e[0];
}
function N(e) {
  return [e & 255];
}
function k(e) {
  return [e & 255, e >> 8 & 255];
}
function U(e) {
  return [e & 255, e >> 8 & 255, e >> 16 & 255, e >> 24 & 255];
}
function V(e) {
  return L(e, 52, 8);
}
function G(e) {
  return L(e, 23, 4);
}
function z(e, t, i) {
  m(e[v], t, {
    get: function () {
      return this[i];
    }
  });
}
function j(e, t, i, n) {
  var r = d(+i);
  if (r + t > e[I]) {
    throw A(y);
  }
  var o = e[w]._b;
  var a = r + e[D];
  var s = o.slice(a, a + t);
  if (n) {
    return s;
  } else {
    return s.reverse();
  }
}
function H(e, t, i, n, r, o) {
  var a = d(+i);
  if (a + t > e[I]) {
    throw A(y);
  }
  var s = e[w]._b;
  var c = a + e[D];
  var u = n(+r);
  for (var l = 0; l < t; l++) {
    s[c + l] = u[o ? l : t - l - 1];
  }
}
if (a.ABV) {
  if (!u(function () {
    b(1);
  }) || !u(function () {
    new b(-1);
  }) || u(function () {
    new b();
    new b(1.5);
    new b(NaN);
    return b.name != "ArrayBuffer";
  })) {
    var W;
    var X = (b = function (e) {
      l(this, b);
      return new S(d(e));
    })[v] = S[v];
    for (var Y = p(S), K = 0; Y.length > K;) {
      if (!((W = Y[K++]) in b)) {
        s(b, W, S[W]);
      }
    }
    if (!o) {
      X.constructor = b;
    }
  }
  var Q = new E(new b(2));
  var q = E[v].setInt8;
  Q.setInt8(0, 2147483648);
  Q.setInt8(1, 2147483649);
  if (!!Q.getInt8(0) || !Q.getInt8(1)) {
    c(E[v], {
      setInt8: function (e, t) {
        q.call(this, e, t << 24 >> 24);
      },
      setUint8: function (e, t) {
        q.call(this, e, t << 24 >> 24);
      }
    }, true);
  }
} else {
  b = function (e) {
    l(this, b, "ArrayBuffer");
    var t = d(e);
    this._b = g.call(new Array(t), 0);
    this[I] = t;
  };
  E = function (e, t, i) {
    l(this, E, "DataView");
    l(e, b, "DataView");
    var n = e[I];
    var r = h(t);
    if (r < 0 || r > n) {
      throw A("Wrong offset!");
    }
    if (r + (i = i === undefined ? n - r : f(i)) > n) {
      throw A("Wrong length!");
    }
    this[w] = e;
    this[D] = r;
    this[I] = i;
  };
  if (r) {
    z(b, "byteLength", "_l");
    z(E, "buffer", "_b");
    z(E, "byteLength", "_l");
    z(E, "byteOffset", "_o");
  }
  c(E[v], {
    getInt8: function (e) {
      return j(this, 1, e)[0] << 24 >> 24;
    },
    getUint8: function (e) {
      return j(this, 1, e)[0];
    },
    getInt16: function (e) {
      var t = j(this, 2, e, arguments[1]);
      return (t[1] << 8 | t[0]) << 16 >> 16;
    },
    getUint16: function (e) {
      var t = j(this, 2, e, arguments[1]);
      return t[1] << 8 | t[0];
    },
    getInt32: function (e) {
      return B(j(this, 4, e, arguments[1]));
    },
    getUint32: function (e) {
      return B(j(this, 4, e, arguments[1])) >>> 0;
    },
    getFloat32: function (e) {
      return F(j(this, 4, e, arguments[1]), 23, 4);
    },
    getFloat64: function (e) {
      return F(j(this, 8, e, arguments[1]), 52, 8);
    },
    setInt8: function (e, t) {
      H(this, 1, e, N, t);
    },
    setUint8: function (e, t) {
      H(this, 1, e, N, t);
    },
    setInt16: function (e, t) {
      H(this, 2, e, k, t, arguments[2]);
    },
    setUint16: function (e, t) {
      H(this, 2, e, k, t, arguments[2]);
    },
    setInt32: function (e, t) {
      H(this, 4, e, U, t, arguments[2]);
    },
    setUint32: function (e, t) {
      H(this, 4, e, U, t, arguments[2]);
    },
    setFloat32: function (e, t) {
      H(this, 4, e, G, t, arguments[2]);
    },
    setFloat64: function (e, t) {
      H(this, 8, e, V, t, arguments[2]);
    }
  });
}
_(b, "ArrayBuffer");
_(E, "DataView");
s(E[v], a.VIEW, true);
exports.ArrayBuffer = b;
exports.DataView = E;