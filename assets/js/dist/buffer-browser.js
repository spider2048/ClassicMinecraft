var e = require("./core-js-global.js");
/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <feross@feross.org> <http://feross.org>
 * @license  MIT
 */
var n = require("./base64-js.js");
var r = require("./ieee754.js");
var o = require("./core-js-_is-array-stringtag.js");
function a() {
  if (c.TYPED_ARRAY_SUPPORT) {
    return 2147483647;
  } else {
    return 1073741823;
  }
}
function s(e, t) {
  if (a() < t) {
    throw new RangeError("Invalid typed array length");
  }
  if (c.TYPED_ARRAY_SUPPORT) {
    (e = new Uint8Array(t)).__proto__ = c.prototype;
  } else {
    if (e === null) {
      e = new c(t);
    }
    e.length = t;
  }
  return e;
}
function c(e, t, i) {
  if (!c.TYPED_ARRAY_SUPPORT && !(this instanceof c)) {
    return new c(e, t, i);
  }
  if (typeof e == "number") {
    if (typeof t == "string") {
      throw new Error("If encoding is specified then the first argument must be a string");
    }
    return h(this, e);
  }
  return u(this, e, t, i);
}
function u(e, t, i, n) {
  if (typeof t == "number") {
    throw new TypeError("\"value\" argument must not be a number");
  }
  if (typeof ArrayBuffer != "undefined" && t instanceof ArrayBuffer) {
    return function (e, t, i, n) {
      t.byteLength;
      if (i < 0 || t.byteLength < i) {
        throw new RangeError("'offset' is out of bounds");
      }
      if (t.byteLength < i + (n || 0)) {
        throw new RangeError("'length' is out of bounds");
      }
      t = i === undefined && n === undefined ? new Uint8Array(t) : n === undefined ? new Uint8Array(t, i) : new Uint8Array(t, i, n);
      if (c.TYPED_ARRAY_SUPPORT) {
        (e = t).__proto__ = c.prototype;
      } else {
        e = f(e, t);
      }
      return e;
    }(e, t, i, n);
  } else if (typeof t == "string") {
    return function (e, t, i) {
      if (typeof i != "string" || i === "") {
        i = "utf8";
      }
      if (!c.isEncoding(i)) {
        throw new TypeError("\"encoding\" must be a valid string encoding");
      }
      var n = p(t, i) | 0;
      var r = (e = s(e, n)).write(t, i);
      if (r !== n) {
        e = e.slice(0, r);
      }
      return e;
    }(e, t, i);
  } else {
    return function (e, t) {
      if (c.isBuffer(t)) {
        var i = d(t.length) | 0;
        if ((e = s(e, i)).length === 0) {
          return e;
        } else {
          t.copy(e, 0, 0, i);
          return e;
        }
      }
      if (t) {
        if (typeof ArrayBuffer != "undefined" && t.buffer instanceof ArrayBuffer || "length" in t) {
          if (typeof t.length != "number" || (n = t.length) != n) {
            return s(e, 0);
          } else {
            return f(e, t);
          }
        }
        if (t.type === "Buffer" && o(t.data)) {
          return f(e, t.data);
        }
      }
      var n;
      throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.");
    }(e, t);
  }
}
function l(e) {
  if (typeof e != "number") {
    throw new TypeError("\"size\" argument must be a number");
  }
  if (e < 0) {
    throw new RangeError("\"size\" argument must not be negative");
  }
}
function h(e, t) {
  l(t);
  e = s(e, t < 0 ? 0 : d(t) | 0);
  if (!c.TYPED_ARRAY_SUPPORT) {
    for (var i = 0; i < t; ++i) {
      e[i] = 0;
    }
  }
  return e;
}
function f(e, t) {
  var i = t.length < 0 ? 0 : d(t.length) | 0;
  e = s(e, i);
  for (var n = 0; n < i; n += 1) {
    e[n] = t[n] & 255;
  }
  return e;
}
function d(e) {
  if (e >= a()) {
    throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + a().toString(16) + " bytes");
  }
  return e | 0;
}
function p(e, t) {
  if (c.isBuffer(e)) {
    return e.length;
  }
  if (typeof ArrayBuffer != "undefined" && typeof ArrayBuffer.isView == "function" && (ArrayBuffer.isView(e) || e instanceof ArrayBuffer)) {
    return e.byteLength;
  }
  if (typeof e != "string") {
    e = "" + e;
  }
  var i = e.length;
  if (i === 0) {
    return 0;
  }
  var n = false;
  while (true) {
    switch (t) {
      case "ascii":
      case "latin1":
      case "binary":
        return i;
      case "utf8":
      case "utf-8":
      case undefined:
        return V(e).length;
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return i * 2;
      case "hex":
        return i >>> 1;
      case "base64":
        return G(e).length;
      default:
        if (n) {
          return V(e).length;
        }
        t = ("" + t).toLowerCase();
        n = true;
    }
  }
}
function m(e, t, i) {
  var n = e[t];
  e[t] = e[i];
  e[i] = n;
}
function g(e, t, i, n, r) {
  if (e.length === 0) {
    return -1;
  }
  if (typeof i == "string") {
    n = i;
    i = 0;
  } else if (i > 2147483647) {
    i = 2147483647;
  } else if (i < -2147483648) {
    i = -2147483648;
  }
  i = +i;
  if (isNaN(i)) {
    i = r ? 0 : e.length - 1;
  }
  if (i < 0) {
    i = e.length + i;
  }
  if (i >= e.length) {
    if (r) {
      return -1;
    }
    i = e.length - 1;
  } else if (i < 0) {
    if (!r) {
      return -1;
    }
    i = 0;
  }
  if (typeof t == "string") {
    t = c.from(t, n);
  }
  if (c.isBuffer(t)) {
    if (t.length === 0) {
      return -1;
    } else {
      return _(e, t, i, n, r);
    }
  }
  if (typeof t == "number") {
    t &= 255;
    if (c.TYPED_ARRAY_SUPPORT && typeof Uint8Array.prototype.indexOf == "function") {
      if (r) {
        return Uint8Array.prototype.indexOf.call(e, t, i);
      } else {
        return Uint8Array.prototype.lastIndexOf.call(e, t, i);
      }
    } else {
      return _(e, [t], i, n, r);
    }
  }
  throw new TypeError("val must be string, number or Buffer");
}
function _(e, t, i, n, r) {
  var o;
  var a = 1;
  var s = e.length;
  var c = t.length;
  if (n !== undefined && ((n = String(n).toLowerCase()) === "ucs2" || n === "ucs-2" || n === "utf16le" || n === "utf-16le")) {
    if (e.length < 2 || t.length < 2) {
      return -1;
    }
    a = 2;
    s /= 2;
    c /= 2;
    i /= 2;
  }
  function u(e, t) {
    if (a === 1) {
      return e[t];
    } else {
      return e.readUInt16BE(t * a);
    }
  }
  if (r) {
    var l = -1;
    for (o = i; o < s; o++) {
      if (u(e, o) === u(t, l === -1 ? 0 : o - l)) {
        if (l === -1) {
          l = o;
        }
        if (o - l + 1 === c) {
          return l * a;
        }
      } else {
        if (l !== -1) {
          o -= o - l;
        }
        l = -1;
      }
    }
  } else {
    if (i + c > s) {
      i = s - c;
    }
    o = i;
    for (; o >= 0; o--) {
      var h = true;
      for (var f = 0; f < c; f++) {
        if (u(e, o + f) !== u(t, f)) {
          h = false;
          break;
        }
      }
      if (h) {
        return o;
      }
    }
  }
  return -1;
}
function v(e, t, i, n) {
  i = Number(i) || 0;
  var r = e.length - i;
  if (n) {
    if ((n = Number(n)) > r) {
      n = r;
    }
  } else {
    n = r;
  }
  var o = t.length;
  if (o % 2 != 0) {
    throw new TypeError("Invalid hex string");
  }
  if (n > o / 2) {
    n = o / 2;
  }
  for (var a = 0; a < n; ++a) {
    var s = parseInt(t.substr(a * 2, 2), 16);
    if (isNaN(s)) {
      return a;
    }
    e[i + a] = s;
  }
  return a;
}
function y(e, t, i, n) {
  return z(V(t, e.length - i), e, i, n);
}
function b(e, t, i, n) {
  return z(function (e) {
    var t = [];
    for (var i = 0; i < e.length; ++i) {
      t.push(e.charCodeAt(i) & 255);
    }
    return t;
  }(t), e, i, n);
}
function E(e, t, i, n) {
  return b(e, t, i, n);
}
function T(e, t, i, n) {
  return z(G(t), e, i, n);
}
function A(e, t, i, n) {
  return z(function (e, t) {
    var i;
    var n;
    var r;
    var o = [];
    for (var a = 0; a < e.length && !((t -= 2) < 0); ++a) {
      i = e.charCodeAt(a);
      n = i >> 8;
      r = i % 256;
      o.push(r);
      o.push(n);
    }
    return o;
  }(t, e.length - i), e, i, n);
}
function x(e, t, i) {
  if (t === 0 && i === e.length) {
    return n.fromByteArray(e);
  } else {
    return n.fromByteArray(e.slice(t, i));
  }
}
function S(e, t, i) {
  i = Math.min(e.length, i);
  var n = [];
  for (var r = t; r < i;) {
    var o;
    var a;
    var s;
    var c;
    var u = e[r];
    var l = null;
    var h = u > 239 ? 4 : u > 223 ? 3 : u > 191 ? 2 : 1;
    if (r + h <= i) {
      switch (h) {
        case 1:
          if (u < 128) {
            l = u;
          }
          break;
        case 2:
          if (((o = e[r + 1]) & 192) == 128 && (c = (u & 31) << 6 | o & 63) > 127) {
            l = c;
          }
          break;
        case 3:
          o = e[r + 1];
          a = e[r + 2];
          if ((o & 192) == 128 && (a & 192) == 128 && (c = (u & 15) << 12 | (o & 63) << 6 | a & 63) > 2047 && (c < 55296 || c > 57343)) {
            l = c;
          }
          break;
        case 4:
          o = e[r + 1];
          a = e[r + 2];
          s = e[r + 3];
          if ((o & 192) == 128 && (a & 192) == 128 && (s & 192) == 128 && (c = (u & 15) << 18 | (o & 63) << 12 | (a & 63) << 6 | s & 63) > 65535 && c < 1114112) {
            l = c;
          }
      }
    }
    if (l === null) {
      l = 65533;
      h = 1;
    } else if (l > 65535) {
      l -= 65536;
      n.push(l >>> 10 & 1023 | 55296);
      l = l & 1023 | 56320;
    }
    n.push(l);
    r += h;
  }
  return function (e) {
    var t = e.length;
    if (t <= C) {
      return String.fromCharCode.apply(String, e);
    }
    var i = "";
    var n = 0;
    while (n < t) {
      i += String.fromCharCode.apply(String, e.slice(n, n += C));
    }
    return i;
  }(n);
}
exports.Buffer = c;
exports.SlowBuffer = function (e) {
  if (+e != e) {
    e = 0;
  }
  return c.alloc(+e);
};
exports.INSPECT_MAX_BYTES = 50;
c.TYPED_ARRAY_SUPPORT = e.TYPED_ARRAY_SUPPORT !== undefined ? e.TYPED_ARRAY_SUPPORT : function () {
  try {
    var e = new Uint8Array(1);
    e.__proto__ = {
      __proto__: Uint8Array.prototype,
      foo: function () {
        return 42;
      }
    };
    return e.foo() === 42 && typeof e.subarray == "function" && e.subarray(1, 1).byteLength === 0;
  } catch (e) {
    return false;
  }
}();
exports.kMaxLength = a();
c.poolSize = 8192;
c._augment = function (e) {
  e.__proto__ = c.prototype;
  return e;
};
c.from = function (e, t, i) {
  return u(null, e, t, i);
};
if (c.TYPED_ARRAY_SUPPORT) {
  c.prototype.__proto__ = Uint8Array.prototype;
  c.__proto__ = Uint8Array;
  if (typeof Symbol != "undefined" && Symbol.species && c[Symbol.species] === c) {
    Object.defineProperty(c, Symbol.species, {
      value: null,
      configurable: true
    });
  }
}
c.alloc = function (e, t, i) {
  return function (e, t, i, n) {
    l(t);
    if (t <= 0) {
      return s(e, t);
    } else if (i !== undefined) {
      if (typeof n == "string") {
        return s(e, t).fill(i, n);
      } else {
        return s(e, t).fill(i);
      }
    } else {
      return s(e, t);
    }
  }(null, e, t, i);
};
c.allocUnsafe = function (e) {
  return h(null, e);
};
c.allocUnsafeSlow = function (e) {
  return h(null, e);
};
c.isBuffer = function (e) {
  return e != null && !!e._isBuffer;
};
c.compare = function (e, t) {
  if (!c.isBuffer(e) || !c.isBuffer(t)) {
    throw new TypeError("Arguments must be Buffers");
  }
  if (e === t) {
    return 0;
  }
  var i = e.length;
  var n = t.length;
  for (var r = 0, o = Math.min(i, n); r < o; ++r) {
    if (e[r] !== t[r]) {
      i = e[r];
      n = t[r];
      break;
    }
  }
  if (i < n) {
    return -1;
  } else if (n < i) {
    return 1;
  } else {
    return 0;
  }
};
c.isEncoding = function (e) {
  switch (String(e).toLowerCase()) {
    case "hex":
    case "utf8":
    case "utf-8":
    case "ascii":
    case "latin1":
    case "binary":
    case "base64":
    case "ucs2":
    case "ucs-2":
    case "utf16le":
    case "utf-16le":
      return true;
    default:
      return false;
  }
};
c.concat = function (e, t) {
  if (!o(e)) {
    throw new TypeError("\"list\" argument must be an Array of Buffers");
  }
  if (e.length === 0) {
    return c.alloc(0);
  }
  var i;
  if (t === undefined) {
    t = 0;
    i = 0;
    for (; i < e.length; ++i) {
      t += e[i].length;
    }
  }
  var n = c.allocUnsafe(t);
  var r = 0;
  for (i = 0; i < e.length; ++i) {
    var a = e[i];
    if (!c.isBuffer(a)) {
      throw new TypeError("\"list\" argument must be an Array of Buffers");
    }
    a.copy(n, r);
    r += a.length;
  }
  return n;
};
c.byteLength = p;
c.prototype._isBuffer = true;
c.prototype.swap16 = function () {
  var e = this.length;
  if (e % 2 != 0) {
    throw new RangeError("Buffer size must be a multiple of 16-bits");
  }
  for (var t = 0; t < e; t += 2) {
    m(this, t, t + 1);
  }
  return this;
};
c.prototype.swap32 = function () {
  var e = this.length;
  if (e % 4 != 0) {
    throw new RangeError("Buffer size must be a multiple of 32-bits");
  }
  for (var t = 0; t < e; t += 4) {
    m(this, t, t + 3);
    m(this, t + 1, t + 2);
  }
  return this;
};
c.prototype.swap64 = function () {
  var e = this.length;
  if (e % 8 != 0) {
    throw new RangeError("Buffer size must be a multiple of 64-bits");
  }
  for (var t = 0; t < e; t += 8) {
    m(this, t, t + 7);
    m(this, t + 1, t + 6);
    m(this, t + 2, t + 5);
    m(this, t + 3, t + 4);
  }
  return this;
};
c.prototype.toString = function () {
  var e = this.length | 0;
  if (e === 0) {
    return "";
  } else if (arguments.length === 0) {
    return S(this, 0, e);
  } else {
    return function (e, t, i) {
      var n = false;
      if (t === undefined || t < 0) {
        t = 0;
      }
      if (t > this.length) {
        return "";
      }
      if (i === undefined || i > this.length) {
        i = this.length;
      }
      if (i <= 0) {
        return "";
      }
      if ((i >>>= 0) <= (t >>>= 0)) {
        return "";
      }
      for (e ||= "utf8";;) {
        switch (e) {
          case "hex":
            return M(this, t, i);
          case "utf8":
          case "utf-8":
            return S(this, t, i);
          case "ascii":
            return P(this, t, i);
          case "latin1":
          case "binary":
            return R(this, t, i);
          case "base64":
            return x(this, t, i);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return O(this, t, i);
          default:
            if (n) {
              throw new TypeError("Unknown encoding: " + e);
            }
            e = (e + "").toLowerCase();
            n = true;
        }
      }
    }.apply(this, arguments);
  }
};
c.prototype.equals = function (e) {
  if (!c.isBuffer(e)) {
    throw new TypeError("Argument must be a Buffer");
  }
  return this === e || c.compare(this, e) === 0;
};
c.prototype.inspect = function () {
  var e = "";
  var i = exports.INSPECT_MAX_BYTES;
  if (this.length > 0) {
    e = this.toString("hex", 0, i).match(/.{2}/g).join(" ");
    if (this.length > i) {
      e += " ... ";
    }
  }
  return "<Buffer " + e + ">";
};
c.prototype.compare = function (e, t, i, n, r) {
  if (!c.isBuffer(e)) {
    throw new TypeError("Argument must be a Buffer");
  }
  if (t === undefined) {
    t = 0;
  }
  if (i === undefined) {
    i = e ? e.length : 0;
  }
  if (n === undefined) {
    n = 0;
  }
  if (r === undefined) {
    r = this.length;
  }
  if (t < 0 || i > e.length || n < 0 || r > this.length) {
    throw new RangeError("out of range index");
  }
  if (n >= r && t >= i) {
    return 0;
  }
  if (n >= r) {
    return -1;
  }
  if (t >= i) {
    return 1;
  }
  if (this === e) {
    return 0;
  }
  var o = (r >>>= 0) - (n >>>= 0);
  var a = (i >>>= 0) - (t >>>= 0);
  for (var s = Math.min(o, a), u = this.slice(n, r), l = e.slice(t, i), h = 0; h < s; ++h) {
    if (u[h] !== l[h]) {
      o = u[h];
      a = l[h];
      break;
    }
  }
  if (o < a) {
    return -1;
  } else if (a < o) {
    return 1;
  } else {
    return 0;
  }
};
c.prototype.includes = function (e, t, i) {
  return this.indexOf(e, t, i) !== -1;
};
c.prototype.indexOf = function (e, t, i) {
  return g(this, e, t, i, true);
};
c.prototype.lastIndexOf = function (e, t, i) {
  return g(this, e, t, i, false);
};
c.prototype.write = function (e, t, i, n) {
  if (t === undefined) {
    n = "utf8";
    i = this.length;
    t = 0;
  } else if (i === undefined && typeof t == "string") {
    n = t;
    i = this.length;
    t = 0;
  } else {
    if (!isFinite(t)) {
      throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    }
    t |= 0;
    if (isFinite(i)) {
      i |= 0;
      if (n === undefined) {
        n = "utf8";
      }
    } else {
      n = i;
      i = undefined;
    }
  }
  var r = this.length - t;
  if (i === undefined || i > r) {
    i = r;
  }
  if (e.length > 0 && (i < 0 || t < 0) || t > this.length) {
    throw new RangeError("Attempt to write outside buffer bounds");
  }
  n ||= "utf8";
  var o = false;
  while (true) {
    switch (n) {
      case "hex":
        return v(this, e, t, i);
      case "utf8":
      case "utf-8":
        return y(this, e, t, i);
      case "ascii":
        return b(this, e, t, i);
      case "latin1":
      case "binary":
        return E(this, e, t, i);
      case "base64":
        return T(this, e, t, i);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return A(this, e, t, i);
      default:
        if (o) {
          throw new TypeError("Unknown encoding: " + n);
        }
        n = ("" + n).toLowerCase();
        o = true;
    }
  }
};
c.prototype.toJSON = function () {
  return {
    type: "Buffer",
    data: Array.prototype.slice.call(this._arr || this, 0)
  };
};
var C = 4096;
function P(e, t, i) {
  var n = "";
  i = Math.min(e.length, i);
  for (var r = t; r < i; ++r) {
    n += String.fromCharCode(e[r] & 127);
  }
  return n;
}
function R(e, t, i) {
  var n = "";
  i = Math.min(e.length, i);
  for (var r = t; r < i; ++r) {
    n += String.fromCharCode(e[r]);
  }
  return n;
}
function M(e, t, i) {
  var n = e.length;
  if (!t || t < 0) {
    t = 0;
  }
  if (!i || i < 0 || i > n) {
    i = n;
  }
  var r = "";
  for (var o = t; o < i; ++o) {
    r += U(e[o]);
  }
  return r;
}
function O(e, t, i) {
  for (var n = e.slice(t, i), r = "", o = 0; o < n.length; o += 2) {
    r += String.fromCharCode(n[o] + n[o + 1] * 256);
  }
  return r;
}
function w(e, t, i) {
  if (e % 1 != 0 || e < 0) {
    throw new RangeError("offset is not uint");
  }
  if (e + t > i) {
    throw new RangeError("Trying to access beyond buffer length");
  }
}
function I(e, t, i, n, r, o) {
  if (!c.isBuffer(e)) {
    throw new TypeError("\"buffer\" argument must be a Buffer instance");
  }
  if (t > r || t < o) {
    throw new RangeError("\"value\" argument is out of bounds");
  }
  if (i + n > e.length) {
    throw new RangeError("Index out of range");
  }
}
function D(e, t, i, n) {
  if (t < 0) {
    t = 65535 + t + 1;
  }
  for (var r = 0, o = Math.min(e.length - i, 2); r < o; ++r) {
    e[i + r] = (t & 255 << (n ? r : 1 - r) * 8) >>> (n ? r : 1 - r) * 8;
  }
}
function L(e, t, i, n) {
  if (t < 0) {
    t = 4294967295 + t + 1;
  }
  for (var r = 0, o = Math.min(e.length - i, 4); r < o; ++r) {
    e[i + r] = t >>> (n ? r : 3 - r) * 8 & 255;
  }
}
function F(e, t, i, n, r, o) {
  if (i + n > e.length) {
    throw new RangeError("Index out of range");
  }
  if (i < 0) {
    throw new RangeError("Index out of range");
  }
}
function B(e, t, i, n, o) {
  if (!o) {
    F(e, 0, i, 4);
  }
  r.write(e, t, i, n, 23, 4);
  return i + 4;
}
function N(e, t, i, n, o) {
  if (!o) {
    F(e, 0, i, 8);
  }
  r.write(e, t, i, n, 52, 8);
  return i + 8;
}
c.prototype.slice = function (e, t) {
  var i;
  var n = this.length;
  if ((e = ~~e) < 0) {
    if ((e += n) < 0) {
      e = 0;
    }
  } else if (e > n) {
    e = n;
  }
  if ((t = t === undefined ? n : ~~t) < 0) {
    if ((t += n) < 0) {
      t = 0;
    }
  } else if (t > n) {
    t = n;
  }
  if (t < e) {
    t = e;
  }
  if (c.TYPED_ARRAY_SUPPORT) {
    (i = this.subarray(e, t)).__proto__ = c.prototype;
  } else {
    var r = t - e;
    i = new c(r, undefined);
    for (var o = 0; o < r; ++o) {
      i[o] = this[o + e];
    }
  }
  return i;
};
c.prototype.readUIntLE = function (e, t, i) {
  e |= 0;
  t |= 0;
  if (!i) {
    w(e, t, this.length);
  }
  var n = this[e];
  for (var r = 1, o = 0; ++o < t && (r *= 256);) {
    n += this[e + o] * r;
  }
  return n;
};
c.prototype.readUIntBE = function (e, t, i) {
  e |= 0;
  t |= 0;
  if (!i) {
    w(e, t, this.length);
  }
  var n = this[e + --t];
  for (var r = 1; t > 0 && (r *= 256);) {
    n += this[e + --t] * r;
  }
  return n;
};
c.prototype.readUInt8 = function (e, t) {
  if (!t) {
    w(e, 1, this.length);
  }
  return this[e];
};
c.prototype.readUInt16LE = function (e, t) {
  if (!t) {
    w(e, 2, this.length);
  }
  return this[e] | this[e + 1] << 8;
};
c.prototype.readUInt16BE = function (e, t) {
  if (!t) {
    w(e, 2, this.length);
  }
  return this[e] << 8 | this[e + 1];
};
c.prototype.readUInt32LE = function (e, t) {
  if (!t) {
    w(e, 4, this.length);
  }
  return (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + this[e + 3] * 16777216;
};
c.prototype.readUInt32BE = function (e, t) {
  if (!t) {
    w(e, 4, this.length);
  }
  return this[e] * 16777216 + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]);
};
c.prototype.readIntLE = function (e, t, i) {
  e |= 0;
  t |= 0;
  if (!i) {
    w(e, t, this.length);
  }
  var n = this[e];
  for (var r = 1, o = 0; ++o < t && (r *= 256);) {
    n += this[e + o] * r;
  }
  if (n >= (r *= 128)) {
    n -= Math.pow(2, t * 8);
  }
  return n;
};
c.prototype.readIntBE = function (e, t, i) {
  e |= 0;
  t |= 0;
  if (!i) {
    w(e, t, this.length);
  }
  for (var n = t, r = 1, o = this[e + --n]; n > 0 && (r *= 256);) {
    o += this[e + --n] * r;
  }
  if (o >= (r *= 128)) {
    o -= Math.pow(2, t * 8);
  }
  return o;
};
c.prototype.readInt8 = function (e, t) {
  if (!t) {
    w(e, 1, this.length);
  }
  if (this[e] & 128) {
    return (255 - this[e] + 1) * -1;
  } else {
    return this[e];
  }
};
c.prototype.readInt16LE = function (e, t) {
  if (!t) {
    w(e, 2, this.length);
  }
  var i = this[e] | this[e + 1] << 8;
  if (i & 32768) {
    return i | -65536;
  } else {
    return i;
  }
};
c.prototype.readInt16BE = function (e, t) {
  if (!t) {
    w(e, 2, this.length);
  }
  var i = this[e + 1] | this[e] << 8;
  if (i & 32768) {
    return i | -65536;
  } else {
    return i;
  }
};
c.prototype.readInt32LE = function (e, t) {
  if (!t) {
    w(e, 4, this.length);
  }
  return this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24;
};
c.prototype.readInt32BE = function (e, t) {
  if (!t) {
    w(e, 4, this.length);
  }
  return this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3];
};
c.prototype.readFloatLE = function (e, t) {
  if (!t) {
    w(e, 4, this.length);
  }
  return r.read(this, e, true, 23, 4);
};
c.prototype.readFloatBE = function (e, t) {
  if (!t) {
    w(e, 4, this.length);
  }
  return r.read(this, e, false, 23, 4);
};
c.prototype.readDoubleLE = function (e, t) {
  if (!t) {
    w(e, 8, this.length);
  }
  return r.read(this, e, true, 52, 8);
};
c.prototype.readDoubleBE = function (e, t) {
  if (!t) {
    w(e, 8, this.length);
  }
  return r.read(this, e, false, 52, 8);
};
c.prototype.writeUIntLE = function (e, t, i, n) {
  if (!(e = +e, t |= 0, i |= 0, n)) {
    I(this, e, t, i, Math.pow(2, i * 8) - 1, 0);
  }
  var r = 1;
  var o = 0;
  for (this[t] = e & 255; ++o < i && (r *= 256);) {
    this[t + o] = e / r & 255;
  }
  return t + i;
};
c.prototype.writeUIntBE = function (e, t, i, n) {
  if (!(e = +e, t |= 0, i |= 0, n)) {
    I(this, e, t, i, Math.pow(2, i * 8) - 1, 0);
  }
  var r = i - 1;
  var o = 1;
  for (this[t + r] = e & 255; --r >= 0 && (o *= 256);) {
    this[t + r] = e / o & 255;
  }
  return t + i;
};
c.prototype.writeUInt8 = function (e, t, i) {
  e = +e;
  t |= 0;
  if (!i) {
    I(this, e, t, 1, 255, 0);
  }
  if (!c.TYPED_ARRAY_SUPPORT) {
    e = Math.floor(e);
  }
  this[t] = e & 255;
  return t + 1;
};
c.prototype.writeUInt16LE = function (e, t, i) {
  e = +e;
  t |= 0;
  if (!i) {
    I(this, e, t, 2, 65535, 0);
  }
  if (c.TYPED_ARRAY_SUPPORT) {
    this[t] = e & 255;
    this[t + 1] = e >>> 8;
  } else {
    D(this, e, t, true);
  }
  return t + 2;
};
c.prototype.writeUInt16BE = function (e, t, i) {
  e = +e;
  t |= 0;
  if (!i) {
    I(this, e, t, 2, 65535, 0);
  }
  if (c.TYPED_ARRAY_SUPPORT) {
    this[t] = e >>> 8;
    this[t + 1] = e & 255;
  } else {
    D(this, e, t, false);
  }
  return t + 2;
};
c.prototype.writeUInt32LE = function (e, t, i) {
  e = +e;
  t |= 0;
  if (!i) {
    I(this, e, t, 4, 4294967295, 0);
  }
  if (c.TYPED_ARRAY_SUPPORT) {
    this[t + 3] = e >>> 24;
    this[t + 2] = e >>> 16;
    this[t + 1] = e >>> 8;
    this[t] = e & 255;
  } else {
    L(this, e, t, true);
  }
  return t + 4;
};
c.prototype.writeUInt32BE = function (e, t, i) {
  e = +e;
  t |= 0;
  if (!i) {
    I(this, e, t, 4, 4294967295, 0);
  }
  if (c.TYPED_ARRAY_SUPPORT) {
    this[t] = e >>> 24;
    this[t + 1] = e >>> 16;
    this[t + 2] = e >>> 8;
    this[t + 3] = e & 255;
  } else {
    L(this, e, t, false);
  }
  return t + 4;
};
c.prototype.writeIntLE = function (e, t, i, n) {
  e = +e;
  t |= 0;
  if (!n) {
    var r = Math.pow(2, i * 8 - 1);
    I(this, e, t, i, r - 1, -r);
  }
  var o = 0;
  var a = 1;
  var s = 0;
  for (this[t] = e & 255; ++o < i && (a *= 256);) {
    if (e < 0 && s === 0 && this[t + o - 1] !== 0) {
      s = 1;
    }
    this[t + o] = (e / a >> 0) - s & 255;
  }
  return t + i;
};
c.prototype.writeIntBE = function (e, t, i, n) {
  e = +e;
  t |= 0;
  if (!n) {
    var r = Math.pow(2, i * 8 - 1);
    I(this, e, t, i, r - 1, -r);
  }
  var o = i - 1;
  var a = 1;
  var s = 0;
  for (this[t + o] = e & 255; --o >= 0 && (a *= 256);) {
    if (e < 0 && s === 0 && this[t + o + 1] !== 0) {
      s = 1;
    }
    this[t + o] = (e / a >> 0) - s & 255;
  }
  return t + i;
};
c.prototype.writeInt8 = function (e, t, i) {
  e = +e;
  t |= 0;
  if (!i) {
    I(this, e, t, 1, 127, -128);
  }
  if (!c.TYPED_ARRAY_SUPPORT) {
    e = Math.floor(e);
  }
  if (e < 0) {
    e = 255 + e + 1;
  }
  this[t] = e & 255;
  return t + 1;
};
c.prototype.writeInt16LE = function (e, t, i) {
  e = +e;
  t |= 0;
  if (!i) {
    I(this, e, t, 2, 32767, -32768);
  }
  if (c.TYPED_ARRAY_SUPPORT) {
    this[t] = e & 255;
    this[t + 1] = e >>> 8;
  } else {
    D(this, e, t, true);
  }
  return t + 2;
};
c.prototype.writeInt16BE = function (e, t, i) {
  e = +e;
  t |= 0;
  if (!i) {
    I(this, e, t, 2, 32767, -32768);
  }
  if (c.TYPED_ARRAY_SUPPORT) {
    this[t] = e >>> 8;
    this[t + 1] = e & 255;
  } else {
    D(this, e, t, false);
  }
  return t + 2;
};
c.prototype.writeInt32LE = function (e, t, i) {
  e = +e;
  t |= 0;
  if (!i) {
    I(this, e, t, 4, 2147483647, -2147483648);
  }
  if (c.TYPED_ARRAY_SUPPORT) {
    this[t] = e & 255;
    this[t + 1] = e >>> 8;
    this[t + 2] = e >>> 16;
    this[t + 3] = e >>> 24;
  } else {
    L(this, e, t, true);
  }
  return t + 4;
};
c.prototype.writeInt32BE = function (e, t, i) {
  e = +e;
  t |= 0;
  if (!i) {
    I(this, e, t, 4, 2147483647, -2147483648);
  }
  if (e < 0) {
    e = 4294967295 + e + 1;
  }
  if (c.TYPED_ARRAY_SUPPORT) {
    this[t] = e >>> 24;
    this[t + 1] = e >>> 16;
    this[t + 2] = e >>> 8;
    this[t + 3] = e & 255;
  } else {
    L(this, e, t, false);
  }
  return t + 4;
};
c.prototype.writeFloatLE = function (e, t, i) {
  return B(this, e, t, true, i);
};
c.prototype.writeFloatBE = function (e, t, i) {
  return B(this, e, t, false, i);
};
c.prototype.writeDoubleLE = function (e, t, i) {
  return N(this, e, t, true, i);
};
c.prototype.writeDoubleBE = function (e, t, i) {
  return N(this, e, t, false, i);
};
c.prototype.copy = function (e, t, i, n) {
  i ||= 0;
  if (!n && n !== 0) {
    n = this.length;
  }
  if (t >= e.length) {
    t = e.length;
  }
  t ||= 0;
  if (n > 0 && n < i) {
    n = i;
  }
  if (n === i) {
    return 0;
  }
  if (e.length === 0 || this.length === 0) {
    return 0;
  }
  if (t < 0) {
    throw new RangeError("targetStart out of bounds");
  }
  if (i < 0 || i >= this.length) {
    throw new RangeError("sourceStart out of bounds");
  }
  if (n < 0) {
    throw new RangeError("sourceEnd out of bounds");
  }
  if (n > this.length) {
    n = this.length;
  }
  if (e.length - t < n - i) {
    n = e.length - t + i;
  }
  var r;
  var o = n - i;
  if (this === e && i < t && t < n) {
    for (r = o - 1; r >= 0; --r) {
      e[r + t] = this[r + i];
    }
  } else if (o < 1000 || !c.TYPED_ARRAY_SUPPORT) {
    for (r = 0; r < o; ++r) {
      e[r + t] = this[r + i];
    }
  } else {
    Uint8Array.prototype.set.call(e, this.subarray(i, i + o), t);
  }
  return o;
};
c.prototype.fill = function (e, t, i, n) {
  if (typeof e == "string") {
    if (typeof t == "string") {
      n = t;
      t = 0;
      i = this.length;
    } else if (typeof i == "string") {
      n = i;
      i = this.length;
    }
    if (e.length === 1) {
      var r = e.charCodeAt(0);
      if (r < 256) {
        e = r;
      }
    }
    if (n !== undefined && typeof n != "string") {
      throw new TypeError("encoding must be a string");
    }
    if (typeof n == "string" && !c.isEncoding(n)) {
      throw new TypeError("Unknown encoding: " + n);
    }
  } else if (typeof e == "number") {
    e &= 255;
  }
  if (t < 0 || this.length < t || this.length < i) {
    throw new RangeError("Out of range index");
  }
  if (i <= t) {
    return this;
  }
  var o;
  t >>>= 0;
  i = i === undefined ? this.length : i >>> 0;
  e ||= 0;
  if (typeof e == "number") {
    for (o = t; o < i; ++o) {
      this[o] = e;
    }
  } else {
    var a = c.isBuffer(e) ? e : V(new c(e, n).toString());
    var s = a.length;
    for (o = 0; o < i - t; ++o) {
      this[o + t] = a[o % s];
    }
  }
  return this;
};
var k = /[^+\/0-9A-Za-z-_]/g;
function U(e) {
  if (e < 16) {
    return "0" + e.toString(16);
  } else {
    return e.toString(16);
  }
}
function V(e, t) {
  var i;
  t = t || Infinity;
  for (var n = e.length, r = null, o = [], a = 0; a < n; ++a) {
    if ((i = e.charCodeAt(a)) > 55295 && i < 57344) {
      if (!r) {
        if (i > 56319) {
          if ((t -= 3) > -1) {
            o.push(239, 191, 189);
          }
          continue;
        }
        if (a + 1 === n) {
          if ((t -= 3) > -1) {
            o.push(239, 191, 189);
          }
          continue;
        }
        r = i;
        continue;
      }
      if (i < 56320) {
        if ((t -= 3) > -1) {
          o.push(239, 191, 189);
        }
        r = i;
        continue;
      }
      i = 65536 + (r - 55296 << 10 | i - 56320);
    } else if (r && (t -= 3) > -1) {
      o.push(239, 191, 189);
    }
    r = null;
    if (i < 128) {
      if ((t -= 1) < 0) {
        break;
      }
      o.push(i);
    } else if (i < 2048) {
      if ((t -= 2) < 0) {
        break;
      }
      o.push(i >> 6 | 192, i & 63 | 128);
    } else if (i < 65536) {
      if ((t -= 3) < 0) {
        break;
      }
      o.push(i >> 12 | 224, i >> 6 & 63 | 128, i & 63 | 128);
    } else {
      if (!(i < 1114112)) {
        throw new Error("Invalid code point");
      }
      if ((t -= 4) < 0) {
        break;
      }
      o.push(i >> 18 | 240, i >> 12 & 63 | 128, i >> 6 & 63 | 128, i & 63 | 128);
    }
  }
  return o;
}
function G(e) {
  return n.toByteArray(function (e) {
    if ((e = function (e) {
      if (e.trim) {
        return e.trim();
      } else {
        return e.replace(/^\s+|\s+$/g, "");
      }
    }(e).replace(k, "")).length < 2) {
      return "";
    }
    while (e.length % 4 != 0) {
      e += "=";
    }
    return e;
  }(e));
}
function z(e, t, i, n) {
  for (var r = 0; r < n && !(r + i >= t.length) && !(r >= e.length); ++r) {
    t[r + i] = e[r];
  }
  return r;
}