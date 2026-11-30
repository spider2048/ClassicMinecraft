var e = require("./webpack-module-polyfill.js")(module);
function t(e) {
  return (t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
(function (e, n) {
  "use strict";

  function r(e, t) {
    if (!e) {
      throw new Error(t || "Assertion failed");
    }
  }
  function o(e, t) {
    e.super_ = t;
    function i() {}
    i.prototype = t.prototype;
    e.prototype = new i();
    e.prototype.constructor = e;
  }
  function a(e, t, i) {
    if (a.isBN(e)) {
      return e;
    }
    this.negative = 0;
    this.words = null;
    this.length = 0;
    this.red = null;
    if (e !== null) {
      if (t === "le" || t === "be") {
        i = t;
        t = 10;
      }
      this._init(e || 0, t || 10, i || "be");
    }
  }
  var s;
  if (t(e) === "object") {
    e.exports = a;
  } else {
    n.BN = a;
  }
  a.BN = a;
  a.wordSize = 26;
  try {
    s = require("./buffer-browser-shim.js").Buffer;
  } catch (e) {}
  function c(e, t, i) {
    var n = 0;
    for (var r = Math.min(e.length, i), o = t; o < r; o++) {
      var a = e.charCodeAt(o) - 48;
      n <<= 4;
      n |= a >= 49 && a <= 54 ? a - 49 + 10 : a >= 17 && a <= 22 ? a - 17 + 10 : a & 15;
    }
    return n;
  }
  function u(e, t, i, n) {
    var r = 0;
    for (var o = Math.min(e.length, i), a = t; a < o; a++) {
      var s = e.charCodeAt(a) - 48;
      r *= n;
      r += s >= 49 ? s - 49 + 10 : s >= 17 ? s - 17 + 10 : s;
    }
    return r;
  }
  a.isBN = function (e) {
    return e instanceof a || e !== null && t(e) === "object" && e.constructor.wordSize === a.wordSize && Array.isArray(e.words);
  };
  a.max = function (e, t) {
    if (e.cmp(t) > 0) {
      return e;
    } else {
      return t;
    }
  };
  a.min = function (e, t) {
    if (e.cmp(t) < 0) {
      return e;
    } else {
      return t;
    }
  };
  a.prototype._init = function (e, i, n) {
    if (typeof e == "number") {
      return this._initNumber(e, i, n);
    }
    if (t(e) === "object") {
      return this._initArray(e, i, n);
    }
    if (i === "hex") {
      i = 16;
    }
    r(i === (i | 0) && i >= 2 && i <= 36);
    var o = 0;
    if ((e = e.toString().replace(/\s+/g, ""))[0] === "-") {
      o++;
    }
    if (i === 16) {
      this._parseHex(e, o);
    } else {
      this._parseBase(e, i, o);
    }
    if (e[0] === "-") {
      this.negative = 1;
    }
    this.strip();
    if (n === "le") {
      this._initArray(this.toArray(), i, n);
    }
  };
  a.prototype._initNumber = function (e, t, i) {
    if (e < 0) {
      this.negative = 1;
      e = -e;
    }
    if (e < 67108864) {
      this.words = [e & 67108863];
      this.length = 1;
    } else if (e < 4503599627370496) {
      this.words = [e & 67108863, e / 67108864 & 67108863];
      this.length = 2;
    } else {
      r(e < 9007199254740992);
      this.words = [e & 67108863, e / 67108864 & 67108863, 1];
      this.length = 3;
    }
    if (i === "le") {
      this._initArray(this.toArray(), t, i);
    }
  };
  a.prototype._initArray = function (e, t, i) {
    r(typeof e.length == "number");
    if (e.length <= 0) {
      this.words = [0];
      this.length = 1;
      return this;
    }
    this.length = Math.ceil(e.length / 3);
    this.words = new Array(this.length);
    for (var n = 0; n < this.length; n++) {
      this.words[n] = 0;
    }
    var o;
    var a;
    var s = 0;
    if (i === "be") {
      n = e.length - 1;
      o = 0;
      for (; n >= 0; n -= 3) {
        a = e[n] | e[n - 1] << 8 | e[n - 2] << 16;
        this.words[o] |= a << s & 67108863;
        this.words[o + 1] = a >>> 26 - s & 67108863;
        if ((s += 24) >= 26) {
          s -= 26;
          o++;
        }
      }
    } else if (i === "le") {
      n = 0;
      o = 0;
      for (; n < e.length; n += 3) {
        a = e[n] | e[n + 1] << 8 | e[n + 2] << 16;
        this.words[o] |= a << s & 67108863;
        this.words[o + 1] = a >>> 26 - s & 67108863;
        if ((s += 24) >= 26) {
          s -= 26;
          o++;
        }
      }
    }
    return this.strip();
  };
  a.prototype._parseHex = function (e, t) {
    this.length = Math.ceil((e.length - t) / 6);
    this.words = new Array(this.length);
    for (var i = 0; i < this.length; i++) {
      this.words[i] = 0;
    }
    var n;
    var r;
    var o = 0;
    i = e.length - 6;
    n = 0;
    for (; i >= t; i -= 6) {
      r = c(e, i, i + 6);
      this.words[n] |= r << o & 67108863;
      this.words[n + 1] |= r >>> 26 - o & 4194303;
      if ((o += 24) >= 26) {
        o -= 26;
        n++;
      }
    }
    if (i + 6 !== t) {
      r = c(e, t, i + 6);
      this.words[n] |= r << o & 67108863;
      this.words[n + 1] |= r >>> 26 - o & 4194303;
    }
    this.strip();
  };
  a.prototype._parseBase = function (e, t, i) {
    this.words = [0];
    this.length = 1;
    var n = 0;
    for (var r = 1; r <= 67108863; r *= t) {
      n++;
    }
    n--;
    r = r / t | 0;
    var o = e.length - i;
    var a = o % n;
    for (var s = Math.min(o, o - a) + i, c = 0, l = i; l < s; l += n) {
      c = u(e, l, l + n, t);
      this.imuln(r);
      if (this.words[0] + c < 67108864) {
        this.words[0] += c;
      } else {
        this._iaddn(c);
      }
    }
    if (a !== 0) {
      var h = 1;
      c = u(e, l, e.length, t);
      l = 0;
      for (; l < a; l++) {
        h *= t;
      }
      this.imuln(h);
      if (this.words[0] + c < 67108864) {
        this.words[0] += c;
      } else {
        this._iaddn(c);
      }
    }
  };
  a.prototype.copy = function (e) {
    e.words = new Array(this.length);
    for (var t = 0; t < this.length; t++) {
      e.words[t] = this.words[t];
    }
    e.length = this.length;
    e.negative = this.negative;
    e.red = this.red;
  };
  a.prototype.clone = function () {
    var e = new a(null);
    this.copy(e);
    return e;
  };
  a.prototype._expand = function (e) {
    while (this.length < e) {
      this.words[this.length++] = 0;
    }
    return this;
  };
  a.prototype.strip = function () {
    while (this.length > 1 && this.words[this.length - 1] === 0) {
      this.length--;
    }
    return this._normSign();
  };
  a.prototype._normSign = function () {
    if (this.length === 1 && this.words[0] === 0) {
      this.negative = 0;
    }
    return this;
  };
  a.prototype.inspect = function () {
    return (this.red ? "<BN-R: " : "<BN: ") + this.toString(16) + ">";
  };
  var l = ["", "0", "00", "000", "0000", "00000", "000000", "0000000", "00000000", "000000000", "0000000000", "00000000000", "000000000000", "0000000000000", "00000000000000", "000000000000000", "0000000000000000", "00000000000000000", "000000000000000000", "0000000000000000000", "00000000000000000000", "000000000000000000000", "0000000000000000000000", "00000000000000000000000", "000000000000000000000000", "0000000000000000000000000"];
  var h = [0, 0, 25, 16, 12, 11, 10, 9, 8, 8, 7, 7, 7, 7, 6, 6, 6, 6, 6, 6, 6, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5];
  var f = [0, 0, 33554432, 43046721, 16777216, 48828125, 60466176, 40353607, 16777216, 43046721, 10000000, 19487171, 35831808, 62748517, 7529536, 11390625, 16777216, 24137569, 34012224, 47045881, 64000000, 4084101, 5153632, 6436343, 7962624, 9765625, 11881376, 14348907, 17210368, 20511149, 24300000, 28629151, 33554432, 39135393, 45435424, 52521875, 60466176];
  function d(e, t, i) {
    i.negative = t.negative ^ e.negative;
    var n = e.length + t.length | 0;
    i.length = n;
    n = n - 1 | 0;
    var r = e.words[0] | 0;
    var o = t.words[0] | 0;
    var a = r * o;
    var s = a & 67108863;
    var c = a / 67108864 | 0;
    i.words[0] = s;
    for (var u = 1; u < n; u++) {
      var l = c >>> 26;
      var h = c & 67108863;
      for (var f = Math.min(u, t.length - 1), d = Math.max(0, u - e.length + 1); d <= f; d++) {
        var p = u - d | 0;
        l += (a = (r = e.words[p] | 0) * (o = t.words[d] | 0) + h) / 67108864 | 0;
        h = a & 67108863;
      }
      i.words[u] = h | 0;
      c = l | 0;
    }
    if (c !== 0) {
      i.words[u] = c | 0;
    } else {
      i.length--;
    }
    return i.strip();
  }
  a.prototype.toString = function (e, t) {
    var i;
    t = t | 0 || 1;
    if ((e = e || 10) === 16 || e === "hex") {
      i = "";
      var n = 0;
      var o = 0;
      for (var a = 0; a < this.length; a++) {
        var s = this.words[a];
        var c = ((s << n | o) & 16777215).toString(16);
        i = (o = s >>> 24 - n & 16777215) !== 0 || a !== this.length - 1 ? l[6 - c.length] + c + i : c + i;
        if ((n += 2) >= 26) {
          n -= 26;
          a--;
        }
      }
      for (o !== 0 && (i = o.toString(16) + i); i.length % t != 0;) {
        i = "0" + i;
      }
      if (this.negative !== 0) {
        i = "-" + i;
      }
      return i;
    }
    if (e === (e | 0) && e >= 2 && e <= 36) {
      var u = h[e];
      var d = f[e];
      i = "";
      var p = this.clone();
      for (p.negative = 0; !p.isZero();) {
        var m = p.modn(d).toString(e);
        i = (p = p.idivn(d)).isZero() ? m + i : l[u - m.length] + m + i;
      }
      for (this.isZero() && (i = "0" + i); i.length % t != 0;) {
        i = "0" + i;
      }
      if (this.negative !== 0) {
        i = "-" + i;
      }
      return i;
    }
    r(false, "Base should be between 2 and 36");
  };
  a.prototype.toNumber = function () {
    var e = this.words[0];
    if (this.length === 2) {
      e += this.words[1] * 67108864;
    } else if (this.length === 3 && this.words[2] === 1) {
      e += 4503599627370496 + this.words[1] * 67108864;
    } else if (this.length > 2) {
      r(false, "Number can only safely store up to 53 bits");
    }
    if (this.negative !== 0) {
      return -e;
    } else {
      return e;
    }
  };
  a.prototype.toJSON = function () {
    return this.toString(16);
  };
  a.prototype.toBuffer = function (e, t) {
    r(s !== undefined);
    return this.toArrayLike(s, e, t);
  };
  a.prototype.toArray = function (e, t) {
    return this.toArrayLike(Array, e, t);
  };
  a.prototype.toArrayLike = function (e, t, i) {
    var n = this.byteLength();
    var o = i || Math.max(1, n);
    r(n <= o, "byte array longer than desired length");
    r(o > 0, "Requested array length <= 0");
    this.strip();
    var a;
    var s;
    var c = t === "le";
    var u = new e(o);
    var l = this.clone();
    if (c) {
      for (s = 0; !l.isZero(); s++) {
        a = l.andln(255);
        l.iushrn(8);
        u[s] = a;
      }
      for (; s < o; s++) {
        u[s] = 0;
      }
    } else {
      for (s = 0; s < o - n; s++) {
        u[s] = 0;
      }
      for (s = 0; !l.isZero(); s++) {
        a = l.andln(255);
        l.iushrn(8);
        u[o - s - 1] = a;
      }
    }
    return u;
  };
  if (Math.clz32) {
    a.prototype._countBits = function (e) {
      return 32 - Math.clz32(e);
    };
  } else {
    a.prototype._countBits = function (e) {
      var t = e;
      var i = 0;
      if (t >= 4096) {
        i += 13;
        t >>>= 13;
      }
      if (t >= 64) {
        i += 7;
        t >>>= 7;
      }
      if (t >= 8) {
        i += 4;
        t >>>= 4;
      }
      if (t >= 2) {
        i += 2;
        t >>>= 2;
      }
      return i + t;
    };
  }
  a.prototype._zeroBits = function (e) {
    if (e === 0) {
      return 26;
    }
    var t = e;
    var i = 0;
    if ((t & 8191) == 0) {
      i += 13;
      t >>>= 13;
    }
    if ((t & 127) == 0) {
      i += 7;
      t >>>= 7;
    }
    if ((t & 15) == 0) {
      i += 4;
      t >>>= 4;
    }
    if ((t & 3) == 0) {
      i += 2;
      t >>>= 2;
    }
    if ((t & 1) == 0) {
      i++;
    }
    return i;
  };
  a.prototype.bitLength = function () {
    var e = this.words[this.length - 1];
    var t = this._countBits(e);
    return (this.length - 1) * 26 + t;
  };
  a.prototype.zeroBits = function () {
    if (this.isZero()) {
      return 0;
    }
    var e = 0;
    for (var t = 0; t < this.length; t++) {
      var i = this._zeroBits(this.words[t]);
      e += i;
      if (i !== 26) {
        break;
      }
    }
    return e;
  };
  a.prototype.byteLength = function () {
    return Math.ceil(this.bitLength() / 8);
  };
  a.prototype.toTwos = function (e) {
    if (this.negative !== 0) {
      return this.abs().inotn(e).iaddn(1);
    } else {
      return this.clone();
    }
  };
  a.prototype.fromTwos = function (e) {
    if (this.testn(e - 1)) {
      return this.notn(e).iaddn(1).ineg();
    } else {
      return this.clone();
    }
  };
  a.prototype.isNeg = function () {
    return this.negative !== 0;
  };
  a.prototype.neg = function () {
    return this.clone().ineg();
  };
  a.prototype.ineg = function () {
    if (!this.isZero()) {
      this.negative ^= 1;
    }
    return this;
  };
  a.prototype.iuor = function (e) {
    while (this.length < e.length) {
      this.words[this.length++] = 0;
    }
    for (var t = 0; t < e.length; t++) {
      this.words[t] = this.words[t] | e.words[t];
    }
    return this.strip();
  };
  a.prototype.ior = function (e) {
    r((this.negative | e.negative) == 0);
    return this.iuor(e);
  };
  a.prototype.or = function (e) {
    if (this.length > e.length) {
      return this.clone().ior(e);
    } else {
      return e.clone().ior(this);
    }
  };
  a.prototype.uor = function (e) {
    if (this.length > e.length) {
      return this.clone().iuor(e);
    } else {
      return e.clone().iuor(this);
    }
  };
  a.prototype.iuand = function (e) {
    var t;
    t = this.length > e.length ? e : this;
    for (var i = 0; i < t.length; i++) {
      this.words[i] = this.words[i] & e.words[i];
    }
    this.length = t.length;
    return this.strip();
  };
  a.prototype.iand = function (e) {
    r((this.negative | e.negative) == 0);
    return this.iuand(e);
  };
  a.prototype.and = function (e) {
    if (this.length > e.length) {
      return this.clone().iand(e);
    } else {
      return e.clone().iand(this);
    }
  };
  a.prototype.uand = function (e) {
    if (this.length > e.length) {
      return this.clone().iuand(e);
    } else {
      return e.clone().iuand(this);
    }
  };
  a.prototype.iuxor = function (e) {
    var t;
    var i;
    if (this.length > e.length) {
      t = this;
      i = e;
    } else {
      t = e;
      i = this;
    }
    for (var n = 0; n < i.length; n++) {
      this.words[n] = t.words[n] ^ i.words[n];
    }
    if (this !== t) {
      for (; n < t.length; n++) {
        this.words[n] = t.words[n];
      }
    }
    this.length = t.length;
    return this.strip();
  };
  a.prototype.ixor = function (e) {
    r((this.negative | e.negative) == 0);
    return this.iuxor(e);
  };
  a.prototype.xor = function (e) {
    if (this.length > e.length) {
      return this.clone().ixor(e);
    } else {
      return e.clone().ixor(this);
    }
  };
  a.prototype.uxor = function (e) {
    if (this.length > e.length) {
      return this.clone().iuxor(e);
    } else {
      return e.clone().iuxor(this);
    }
  };
  a.prototype.inotn = function (e) {
    r(typeof e == "number" && e >= 0);
    var t = Math.ceil(e / 26) | 0;
    var i = e % 26;
    this._expand(t);
    if (i > 0) {
      t--;
    }
    for (var n = 0; n < t; n++) {
      this.words[n] = ~this.words[n] & 67108863;
    }
    if (i > 0) {
      this.words[n] = ~this.words[n] & 67108863 >> 26 - i;
    }
    return this.strip();
  };
  a.prototype.notn = function (e) {
    return this.clone().inotn(e);
  };
  a.prototype.setn = function (e, t) {
    r(typeof e == "number" && e >= 0);
    var i = e / 26 | 0;
    var n = e % 26;
    this._expand(i + 1);
    this.words[i] = t ? this.words[i] | 1 << n : this.words[i] & ~(1 << n);
    return this.strip();
  };
  a.prototype.iadd = function (e) {
    var t;
    var i;
    var n;
    if (this.negative !== 0 && e.negative === 0) {
      this.negative = 0;
      t = this.isub(e);
      this.negative ^= 1;
      return this._normSign();
    }
    if (this.negative === 0 && e.negative !== 0) {
      e.negative = 0;
      t = this.isub(e);
      e.negative = 1;
      return t._normSign();
    }
    if (this.length > e.length) {
      i = this;
      n = e;
    } else {
      i = e;
      n = this;
    }
    var r = 0;
    for (var o = 0; o < n.length; o++) {
      t = (i.words[o] | 0) + (n.words[o] | 0) + r;
      this.words[o] = t & 67108863;
      r = t >>> 26;
    }
    for (; r !== 0 && o < i.length; o++) {
      t = (i.words[o] | 0) + r;
      this.words[o] = t & 67108863;
      r = t >>> 26;
    }
    this.length = i.length;
    if (r !== 0) {
      this.words[this.length] = r;
      this.length++;
    } else if (i !== this) {
      for (; o < i.length; o++) {
        this.words[o] = i.words[o];
      }
    }
    return this;
  };
  a.prototype.add = function (e) {
    var t;
    if (e.negative !== 0 && this.negative === 0) {
      e.negative = 0;
      t = this.sub(e);
      e.negative ^= 1;
      return t;
    } else if (e.negative === 0 && this.negative !== 0) {
      this.negative = 0;
      t = e.sub(this);
      this.negative = 1;
      return t;
    } else if (this.length > e.length) {
      return this.clone().iadd(e);
    } else {
      return e.clone().iadd(this);
    }
  };
  a.prototype.isub = function (e) {
    if (e.negative !== 0) {
      e.negative = 0;
      var t = this.iadd(e);
      e.negative = 1;
      return t._normSign();
    }
    if (this.negative !== 0) {
      this.negative = 0;
      this.iadd(e);
      this.negative = 1;
      return this._normSign();
    }
    var i;
    var n;
    var r = this.cmp(e);
    if (r === 0) {
      this.negative = 0;
      this.length = 1;
      this.words[0] = 0;
      return this;
    }
    if (r > 0) {
      i = this;
      n = e;
    } else {
      i = e;
      n = this;
    }
    var o = 0;
    for (var a = 0; a < n.length; a++) {
      o = (t = (i.words[a] | 0) - (n.words[a] | 0) + o) >> 26;
      this.words[a] = t & 67108863;
    }
    for (; o !== 0 && a < i.length; a++) {
      o = (t = (i.words[a] | 0) + o) >> 26;
      this.words[a] = t & 67108863;
    }
    if (o === 0 && a < i.length && i !== this) {
      for (; a < i.length; a++) {
        this.words[a] = i.words[a];
      }
    }
    this.length = Math.max(this.length, a);
    if (i !== this) {
      this.negative = 1;
    }
    return this.strip();
  };
  a.prototype.sub = function (e) {
    return this.clone().isub(e);
  };
  function p(e, t, i) {
    var n;
    var r;
    var o;
    var a = e.words;
    var s = t.words;
    var c = i.words;
    var u = 0;
    var l = a[0] | 0;
    var h = l & 8191;
    var f = l >>> 13;
    var d = a[1] | 0;
    var p = d & 8191;
    var m = d >>> 13;
    var g = a[2] | 0;
    var _ = g & 8191;
    var v = g >>> 13;
    var y = a[3] | 0;
    var b = y & 8191;
    var E = y >>> 13;
    var T = a[4] | 0;
    var A = T & 8191;
    var x = T >>> 13;
    var S = a[5] | 0;
    var C = S & 8191;
    var P = S >>> 13;
    var R = a[6] | 0;
    var M = R & 8191;
    var O = R >>> 13;
    var w = a[7] | 0;
    var I = w & 8191;
    var D = w >>> 13;
    var L = a[8] | 0;
    var F = L & 8191;
    var B = L >>> 13;
    var N = a[9] | 0;
    var k = N & 8191;
    var U = N >>> 13;
    var V = s[0] | 0;
    var G = V & 8191;
    var z = V >>> 13;
    var j = s[1] | 0;
    var H = j & 8191;
    var W = j >>> 13;
    var X = s[2] | 0;
    var Y = X & 8191;
    var K = X >>> 13;
    var Q = s[3] | 0;
    var q = Q & 8191;
    var Z = Q >>> 13;
    var J = s[4] | 0;
    var $ = J & 8191;
    var ee = J >>> 13;
    var te = s[5] | 0;
    var ie = te & 8191;
    var ne = te >>> 13;
    var re = s[6] | 0;
    var oe = re & 8191;
    var ae = re >>> 13;
    var se = s[7] | 0;
    var ce = se & 8191;
    var ue = se >>> 13;
    var le = s[8] | 0;
    var he = le & 8191;
    var fe = le >>> 13;
    var de = s[9] | 0;
    var pe = de & 8191;
    var me = de >>> 13;
    i.negative = e.negative ^ t.negative;
    i.length = 19;
    var ge = (u + (n = Math.imul(h, G)) | 0) + (((r = (r = Math.imul(h, z)) + Math.imul(f, G) | 0) & 8191) << 13) | 0;
    u = ((o = Math.imul(f, z)) + (r >>> 13) | 0) + (ge >>> 26) | 0;
    ge &= 67108863;
    n = Math.imul(p, G);
    r = (r = Math.imul(p, z)) + Math.imul(m, G) | 0;
    o = Math.imul(m, z);
    var _e = (u + (n = n + Math.imul(h, H) | 0) | 0) + (((r = (r = r + Math.imul(h, W) | 0) + Math.imul(f, H) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(f, W) | 0) + (r >>> 13) | 0) + (_e >>> 26) | 0;
    _e &= 67108863;
    n = Math.imul(_, G);
    r = (r = Math.imul(_, z)) + Math.imul(v, G) | 0;
    o = Math.imul(v, z);
    n = n + Math.imul(p, H) | 0;
    r = (r = r + Math.imul(p, W) | 0) + Math.imul(m, H) | 0;
    o = o + Math.imul(m, W) | 0;
    var ve = (u + (n = n + Math.imul(h, Y) | 0) | 0) + (((r = (r = r + Math.imul(h, K) | 0) + Math.imul(f, Y) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(f, K) | 0) + (r >>> 13) | 0) + (ve >>> 26) | 0;
    ve &= 67108863;
    n = Math.imul(b, G);
    r = (r = Math.imul(b, z)) + Math.imul(E, G) | 0;
    o = Math.imul(E, z);
    n = n + Math.imul(_, H) | 0;
    r = (r = r + Math.imul(_, W) | 0) + Math.imul(v, H) | 0;
    o = o + Math.imul(v, W) | 0;
    n = n + Math.imul(p, Y) | 0;
    r = (r = r + Math.imul(p, K) | 0) + Math.imul(m, Y) | 0;
    o = o + Math.imul(m, K) | 0;
    var ye = (u + (n = n + Math.imul(h, q) | 0) | 0) + (((r = (r = r + Math.imul(h, Z) | 0) + Math.imul(f, q) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(f, Z) | 0) + (r >>> 13) | 0) + (ye >>> 26) | 0;
    ye &= 67108863;
    n = Math.imul(A, G);
    r = (r = Math.imul(A, z)) + Math.imul(x, G) | 0;
    o = Math.imul(x, z);
    n = n + Math.imul(b, H) | 0;
    r = (r = r + Math.imul(b, W) | 0) + Math.imul(E, H) | 0;
    o = o + Math.imul(E, W) | 0;
    n = n + Math.imul(_, Y) | 0;
    r = (r = r + Math.imul(_, K) | 0) + Math.imul(v, Y) | 0;
    o = o + Math.imul(v, K) | 0;
    n = n + Math.imul(p, q) | 0;
    r = (r = r + Math.imul(p, Z) | 0) + Math.imul(m, q) | 0;
    o = o + Math.imul(m, Z) | 0;
    var be = (u + (n = n + Math.imul(h, $) | 0) | 0) + (((r = (r = r + Math.imul(h, ee) | 0) + Math.imul(f, $) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(f, ee) | 0) + (r >>> 13) | 0) + (be >>> 26) | 0;
    be &= 67108863;
    n = Math.imul(C, G);
    r = (r = Math.imul(C, z)) + Math.imul(P, G) | 0;
    o = Math.imul(P, z);
    n = n + Math.imul(A, H) | 0;
    r = (r = r + Math.imul(A, W) | 0) + Math.imul(x, H) | 0;
    o = o + Math.imul(x, W) | 0;
    n = n + Math.imul(b, Y) | 0;
    r = (r = r + Math.imul(b, K) | 0) + Math.imul(E, Y) | 0;
    o = o + Math.imul(E, K) | 0;
    n = n + Math.imul(_, q) | 0;
    r = (r = r + Math.imul(_, Z) | 0) + Math.imul(v, q) | 0;
    o = o + Math.imul(v, Z) | 0;
    n = n + Math.imul(p, $) | 0;
    r = (r = r + Math.imul(p, ee) | 0) + Math.imul(m, $) | 0;
    o = o + Math.imul(m, ee) | 0;
    var Ee = (u + (n = n + Math.imul(h, ie) | 0) | 0) + (((r = (r = r + Math.imul(h, ne) | 0) + Math.imul(f, ie) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(f, ne) | 0) + (r >>> 13) | 0) + (Ee >>> 26) | 0;
    Ee &= 67108863;
    n = Math.imul(M, G);
    r = (r = Math.imul(M, z)) + Math.imul(O, G) | 0;
    o = Math.imul(O, z);
    n = n + Math.imul(C, H) | 0;
    r = (r = r + Math.imul(C, W) | 0) + Math.imul(P, H) | 0;
    o = o + Math.imul(P, W) | 0;
    n = n + Math.imul(A, Y) | 0;
    r = (r = r + Math.imul(A, K) | 0) + Math.imul(x, Y) | 0;
    o = o + Math.imul(x, K) | 0;
    n = n + Math.imul(b, q) | 0;
    r = (r = r + Math.imul(b, Z) | 0) + Math.imul(E, q) | 0;
    o = o + Math.imul(E, Z) | 0;
    n = n + Math.imul(_, $) | 0;
    r = (r = r + Math.imul(_, ee) | 0) + Math.imul(v, $) | 0;
    o = o + Math.imul(v, ee) | 0;
    n = n + Math.imul(p, ie) | 0;
    r = (r = r + Math.imul(p, ne) | 0) + Math.imul(m, ie) | 0;
    o = o + Math.imul(m, ne) | 0;
    var Te = (u + (n = n + Math.imul(h, oe) | 0) | 0) + (((r = (r = r + Math.imul(h, ae) | 0) + Math.imul(f, oe) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(f, ae) | 0) + (r >>> 13) | 0) + (Te >>> 26) | 0;
    Te &= 67108863;
    n = Math.imul(I, G);
    r = (r = Math.imul(I, z)) + Math.imul(D, G) | 0;
    o = Math.imul(D, z);
    n = n + Math.imul(M, H) | 0;
    r = (r = r + Math.imul(M, W) | 0) + Math.imul(O, H) | 0;
    o = o + Math.imul(O, W) | 0;
    n = n + Math.imul(C, Y) | 0;
    r = (r = r + Math.imul(C, K) | 0) + Math.imul(P, Y) | 0;
    o = o + Math.imul(P, K) | 0;
    n = n + Math.imul(A, q) | 0;
    r = (r = r + Math.imul(A, Z) | 0) + Math.imul(x, q) | 0;
    o = o + Math.imul(x, Z) | 0;
    n = n + Math.imul(b, $) | 0;
    r = (r = r + Math.imul(b, ee) | 0) + Math.imul(E, $) | 0;
    o = o + Math.imul(E, ee) | 0;
    n = n + Math.imul(_, ie) | 0;
    r = (r = r + Math.imul(_, ne) | 0) + Math.imul(v, ie) | 0;
    o = o + Math.imul(v, ne) | 0;
    n = n + Math.imul(p, oe) | 0;
    r = (r = r + Math.imul(p, ae) | 0) + Math.imul(m, oe) | 0;
    o = o + Math.imul(m, ae) | 0;
    var Ae = (u + (n = n + Math.imul(h, ce) | 0) | 0) + (((r = (r = r + Math.imul(h, ue) | 0) + Math.imul(f, ce) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(f, ue) | 0) + (r >>> 13) | 0) + (Ae >>> 26) | 0;
    Ae &= 67108863;
    n = Math.imul(F, G);
    r = (r = Math.imul(F, z)) + Math.imul(B, G) | 0;
    o = Math.imul(B, z);
    n = n + Math.imul(I, H) | 0;
    r = (r = r + Math.imul(I, W) | 0) + Math.imul(D, H) | 0;
    o = o + Math.imul(D, W) | 0;
    n = n + Math.imul(M, Y) | 0;
    r = (r = r + Math.imul(M, K) | 0) + Math.imul(O, Y) | 0;
    o = o + Math.imul(O, K) | 0;
    n = n + Math.imul(C, q) | 0;
    r = (r = r + Math.imul(C, Z) | 0) + Math.imul(P, q) | 0;
    o = o + Math.imul(P, Z) | 0;
    n = n + Math.imul(A, $) | 0;
    r = (r = r + Math.imul(A, ee) | 0) + Math.imul(x, $) | 0;
    o = o + Math.imul(x, ee) | 0;
    n = n + Math.imul(b, ie) | 0;
    r = (r = r + Math.imul(b, ne) | 0) + Math.imul(E, ie) | 0;
    o = o + Math.imul(E, ne) | 0;
    n = n + Math.imul(_, oe) | 0;
    r = (r = r + Math.imul(_, ae) | 0) + Math.imul(v, oe) | 0;
    o = o + Math.imul(v, ae) | 0;
    n = n + Math.imul(p, ce) | 0;
    r = (r = r + Math.imul(p, ue) | 0) + Math.imul(m, ce) | 0;
    o = o + Math.imul(m, ue) | 0;
    var xe = (u + (n = n + Math.imul(h, he) | 0) | 0) + (((r = (r = r + Math.imul(h, fe) | 0) + Math.imul(f, he) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(f, fe) | 0) + (r >>> 13) | 0) + (xe >>> 26) | 0;
    xe &= 67108863;
    n = Math.imul(k, G);
    r = (r = Math.imul(k, z)) + Math.imul(U, G) | 0;
    o = Math.imul(U, z);
    n = n + Math.imul(F, H) | 0;
    r = (r = r + Math.imul(F, W) | 0) + Math.imul(B, H) | 0;
    o = o + Math.imul(B, W) | 0;
    n = n + Math.imul(I, Y) | 0;
    r = (r = r + Math.imul(I, K) | 0) + Math.imul(D, Y) | 0;
    o = o + Math.imul(D, K) | 0;
    n = n + Math.imul(M, q) | 0;
    r = (r = r + Math.imul(M, Z) | 0) + Math.imul(O, q) | 0;
    o = o + Math.imul(O, Z) | 0;
    n = n + Math.imul(C, $) | 0;
    r = (r = r + Math.imul(C, ee) | 0) + Math.imul(P, $) | 0;
    o = o + Math.imul(P, ee) | 0;
    n = n + Math.imul(A, ie) | 0;
    r = (r = r + Math.imul(A, ne) | 0) + Math.imul(x, ie) | 0;
    o = o + Math.imul(x, ne) | 0;
    n = n + Math.imul(b, oe) | 0;
    r = (r = r + Math.imul(b, ae) | 0) + Math.imul(E, oe) | 0;
    o = o + Math.imul(E, ae) | 0;
    n = n + Math.imul(_, ce) | 0;
    r = (r = r + Math.imul(_, ue) | 0) + Math.imul(v, ce) | 0;
    o = o + Math.imul(v, ue) | 0;
    n = n + Math.imul(p, he) | 0;
    r = (r = r + Math.imul(p, fe) | 0) + Math.imul(m, he) | 0;
    o = o + Math.imul(m, fe) | 0;
    var Se = (u + (n = n + Math.imul(h, pe) | 0) | 0) + (((r = (r = r + Math.imul(h, me) | 0) + Math.imul(f, pe) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(f, me) | 0) + (r >>> 13) | 0) + (Se >>> 26) | 0;
    Se &= 67108863;
    n = Math.imul(k, H);
    r = (r = Math.imul(k, W)) + Math.imul(U, H) | 0;
    o = Math.imul(U, W);
    n = n + Math.imul(F, Y) | 0;
    r = (r = r + Math.imul(F, K) | 0) + Math.imul(B, Y) | 0;
    o = o + Math.imul(B, K) | 0;
    n = n + Math.imul(I, q) | 0;
    r = (r = r + Math.imul(I, Z) | 0) + Math.imul(D, q) | 0;
    o = o + Math.imul(D, Z) | 0;
    n = n + Math.imul(M, $) | 0;
    r = (r = r + Math.imul(M, ee) | 0) + Math.imul(O, $) | 0;
    o = o + Math.imul(O, ee) | 0;
    n = n + Math.imul(C, ie) | 0;
    r = (r = r + Math.imul(C, ne) | 0) + Math.imul(P, ie) | 0;
    o = o + Math.imul(P, ne) | 0;
    n = n + Math.imul(A, oe) | 0;
    r = (r = r + Math.imul(A, ae) | 0) + Math.imul(x, oe) | 0;
    o = o + Math.imul(x, ae) | 0;
    n = n + Math.imul(b, ce) | 0;
    r = (r = r + Math.imul(b, ue) | 0) + Math.imul(E, ce) | 0;
    o = o + Math.imul(E, ue) | 0;
    n = n + Math.imul(_, he) | 0;
    r = (r = r + Math.imul(_, fe) | 0) + Math.imul(v, he) | 0;
    o = o + Math.imul(v, fe) | 0;
    var Ce = (u + (n = n + Math.imul(p, pe) | 0) | 0) + (((r = (r = r + Math.imul(p, me) | 0) + Math.imul(m, pe) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(m, me) | 0) + (r >>> 13) | 0) + (Ce >>> 26) | 0;
    Ce &= 67108863;
    n = Math.imul(k, Y);
    r = (r = Math.imul(k, K)) + Math.imul(U, Y) | 0;
    o = Math.imul(U, K);
    n = n + Math.imul(F, q) | 0;
    r = (r = r + Math.imul(F, Z) | 0) + Math.imul(B, q) | 0;
    o = o + Math.imul(B, Z) | 0;
    n = n + Math.imul(I, $) | 0;
    r = (r = r + Math.imul(I, ee) | 0) + Math.imul(D, $) | 0;
    o = o + Math.imul(D, ee) | 0;
    n = n + Math.imul(M, ie) | 0;
    r = (r = r + Math.imul(M, ne) | 0) + Math.imul(O, ie) | 0;
    o = o + Math.imul(O, ne) | 0;
    n = n + Math.imul(C, oe) | 0;
    r = (r = r + Math.imul(C, ae) | 0) + Math.imul(P, oe) | 0;
    o = o + Math.imul(P, ae) | 0;
    n = n + Math.imul(A, ce) | 0;
    r = (r = r + Math.imul(A, ue) | 0) + Math.imul(x, ce) | 0;
    o = o + Math.imul(x, ue) | 0;
    n = n + Math.imul(b, he) | 0;
    r = (r = r + Math.imul(b, fe) | 0) + Math.imul(E, he) | 0;
    o = o + Math.imul(E, fe) | 0;
    var Pe = (u + (n = n + Math.imul(_, pe) | 0) | 0) + (((r = (r = r + Math.imul(_, me) | 0) + Math.imul(v, pe) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(v, me) | 0) + (r >>> 13) | 0) + (Pe >>> 26) | 0;
    Pe &= 67108863;
    n = Math.imul(k, q);
    r = (r = Math.imul(k, Z)) + Math.imul(U, q) | 0;
    o = Math.imul(U, Z);
    n = n + Math.imul(F, $) | 0;
    r = (r = r + Math.imul(F, ee) | 0) + Math.imul(B, $) | 0;
    o = o + Math.imul(B, ee) | 0;
    n = n + Math.imul(I, ie) | 0;
    r = (r = r + Math.imul(I, ne) | 0) + Math.imul(D, ie) | 0;
    o = o + Math.imul(D, ne) | 0;
    n = n + Math.imul(M, oe) | 0;
    r = (r = r + Math.imul(M, ae) | 0) + Math.imul(O, oe) | 0;
    o = o + Math.imul(O, ae) | 0;
    n = n + Math.imul(C, ce) | 0;
    r = (r = r + Math.imul(C, ue) | 0) + Math.imul(P, ce) | 0;
    o = o + Math.imul(P, ue) | 0;
    n = n + Math.imul(A, he) | 0;
    r = (r = r + Math.imul(A, fe) | 0) + Math.imul(x, he) | 0;
    o = o + Math.imul(x, fe) | 0;
    var Re = (u + (n = n + Math.imul(b, pe) | 0) | 0) + (((r = (r = r + Math.imul(b, me) | 0) + Math.imul(E, pe) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(E, me) | 0) + (r >>> 13) | 0) + (Re >>> 26) | 0;
    Re &= 67108863;
    n = Math.imul(k, $);
    r = (r = Math.imul(k, ee)) + Math.imul(U, $) | 0;
    o = Math.imul(U, ee);
    n = n + Math.imul(F, ie) | 0;
    r = (r = r + Math.imul(F, ne) | 0) + Math.imul(B, ie) | 0;
    o = o + Math.imul(B, ne) | 0;
    n = n + Math.imul(I, oe) | 0;
    r = (r = r + Math.imul(I, ae) | 0) + Math.imul(D, oe) | 0;
    o = o + Math.imul(D, ae) | 0;
    n = n + Math.imul(M, ce) | 0;
    r = (r = r + Math.imul(M, ue) | 0) + Math.imul(O, ce) | 0;
    o = o + Math.imul(O, ue) | 0;
    n = n + Math.imul(C, he) | 0;
    r = (r = r + Math.imul(C, fe) | 0) + Math.imul(P, he) | 0;
    o = o + Math.imul(P, fe) | 0;
    var Me = (u + (n = n + Math.imul(A, pe) | 0) | 0) + (((r = (r = r + Math.imul(A, me) | 0) + Math.imul(x, pe) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(x, me) | 0) + (r >>> 13) | 0) + (Me >>> 26) | 0;
    Me &= 67108863;
    n = Math.imul(k, ie);
    r = (r = Math.imul(k, ne)) + Math.imul(U, ie) | 0;
    o = Math.imul(U, ne);
    n = n + Math.imul(F, oe) | 0;
    r = (r = r + Math.imul(F, ae) | 0) + Math.imul(B, oe) | 0;
    o = o + Math.imul(B, ae) | 0;
    n = n + Math.imul(I, ce) | 0;
    r = (r = r + Math.imul(I, ue) | 0) + Math.imul(D, ce) | 0;
    o = o + Math.imul(D, ue) | 0;
    n = n + Math.imul(M, he) | 0;
    r = (r = r + Math.imul(M, fe) | 0) + Math.imul(O, he) | 0;
    o = o + Math.imul(O, fe) | 0;
    var Oe = (u + (n = n + Math.imul(C, pe) | 0) | 0) + (((r = (r = r + Math.imul(C, me) | 0) + Math.imul(P, pe) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(P, me) | 0) + (r >>> 13) | 0) + (Oe >>> 26) | 0;
    Oe &= 67108863;
    n = Math.imul(k, oe);
    r = (r = Math.imul(k, ae)) + Math.imul(U, oe) | 0;
    o = Math.imul(U, ae);
    n = n + Math.imul(F, ce) | 0;
    r = (r = r + Math.imul(F, ue) | 0) + Math.imul(B, ce) | 0;
    o = o + Math.imul(B, ue) | 0;
    n = n + Math.imul(I, he) | 0;
    r = (r = r + Math.imul(I, fe) | 0) + Math.imul(D, he) | 0;
    o = o + Math.imul(D, fe) | 0;
    var we = (u + (n = n + Math.imul(M, pe) | 0) | 0) + (((r = (r = r + Math.imul(M, me) | 0) + Math.imul(O, pe) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(O, me) | 0) + (r >>> 13) | 0) + (we >>> 26) | 0;
    we &= 67108863;
    n = Math.imul(k, ce);
    r = (r = Math.imul(k, ue)) + Math.imul(U, ce) | 0;
    o = Math.imul(U, ue);
    n = n + Math.imul(F, he) | 0;
    r = (r = r + Math.imul(F, fe) | 0) + Math.imul(B, he) | 0;
    o = o + Math.imul(B, fe) | 0;
    var Ie = (u + (n = n + Math.imul(I, pe) | 0) | 0) + (((r = (r = r + Math.imul(I, me) | 0) + Math.imul(D, pe) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(D, me) | 0) + (r >>> 13) | 0) + (Ie >>> 26) | 0;
    Ie &= 67108863;
    n = Math.imul(k, he);
    r = (r = Math.imul(k, fe)) + Math.imul(U, he) | 0;
    o = Math.imul(U, fe);
    var De = (u + (n = n + Math.imul(F, pe) | 0) | 0) + (((r = (r = r + Math.imul(F, me) | 0) + Math.imul(B, pe) | 0) & 8191) << 13) | 0;
    u = ((o = o + Math.imul(B, me) | 0) + (r >>> 13) | 0) + (De >>> 26) | 0;
    De &= 67108863;
    var Le = (u + (n = Math.imul(k, pe)) | 0) + (((r = (r = Math.imul(k, me)) + Math.imul(U, pe) | 0) & 8191) << 13) | 0;
    u = ((o = Math.imul(U, me)) + (r >>> 13) | 0) + (Le >>> 26) | 0;
    Le &= 67108863;
    c[0] = ge;
    c[1] = _e;
    c[2] = ve;
    c[3] = ye;
    c[4] = be;
    c[5] = Ee;
    c[6] = Te;
    c[7] = Ae;
    c[8] = xe;
    c[9] = Se;
    c[10] = Ce;
    c[11] = Pe;
    c[12] = Re;
    c[13] = Me;
    c[14] = Oe;
    c[15] = we;
    c[16] = Ie;
    c[17] = De;
    c[18] = Le;
    if (u !== 0) {
      c[19] = u;
      i.length++;
    }
    return i;
  }
  function m(e, t, i) {
    return new g().mulp(e, t, i);
  }
  function g(e, t) {
    this.x = e;
    this.y = t;
  }
  if (!Math.imul) {
    p = d;
  }
  a.prototype.mulTo = function (e, t) {
    var i = this.length + e.length;
    if (this.length === 10 && e.length === 10) {
      return p(this, e, t);
    } else if (i < 63) {
      return d(this, e, t);
    } else if (i < 1024) {
      return function (e, t, i) {
        i.negative = t.negative ^ e.negative;
        i.length = e.length + t.length;
        var n = 0;
        var r = 0;
        for (var o = 0; o < i.length - 1; o++) {
          var a = r;
          r = 0;
          var s = n & 67108863;
          for (var c = Math.min(o, t.length - 1), u = Math.max(0, o - e.length + 1); u <= c; u++) {
            var l = o - u;
            var h = (e.words[l] | 0) * (t.words[u] | 0);
            var f = h & 67108863;
            s = (f = f + s | 0) & 67108863;
            r += (a = (a = a + (h / 67108864 | 0) | 0) + (f >>> 26) | 0) >>> 26;
            a &= 67108863;
          }
          i.words[o] = s;
          n = a;
          a = r;
        }
        if (n !== 0) {
          i.words[o] = n;
        } else {
          i.length--;
        }
        return i.strip();
      }(this, e, t);
    } else {
      return m(this, e, t);
    }
  };
  g.prototype.makeRBT = function (e) {
    var t = new Array(e);
    var i = a.prototype._countBits(e) - 1;
    for (var n = 0; n < e; n++) {
      t[n] = this.revBin(n, i, e);
    }
    return t;
  };
  g.prototype.revBin = function (e, t, i) {
    if (e === 0 || e === i - 1) {
      return e;
    }
    var n = 0;
    for (var r = 0; r < t; r++) {
      n |= (e & 1) << t - r - 1;
      e >>= 1;
    }
    return n;
  };
  g.prototype.permute = function (e, t, i, n, r, o) {
    for (var a = 0; a < o; a++) {
      n[a] = t[e[a]];
      r[a] = i[e[a]];
    }
  };
  g.prototype.transform = function (e, t, i, n, r, o) {
    this.permute(o, e, t, i, n, r);
    for (var a = 1; a < r; a <<= 1) {
      for (var s = a << 1, c = Math.cos(Math.PI * 2 / s), u = Math.sin(Math.PI * 2 / s), l = 0; l < r; l += s) {
        var h = c;
        var f = u;
        for (var d = 0; d < a; d++) {
          var p = i[l + d];
          var m = n[l + d];
          var g = i[l + d + a];
          var _ = n[l + d + a];
          var v = h * g - f * _;
          _ = h * _ + f * g;
          g = v;
          i[l + d] = p + g;
          n[l + d] = m + _;
          i[l + d + a] = p - g;
          n[l + d + a] = m - _;
          if (d !== s) {
            v = c * h - u * f;
            f = c * f + u * h;
            h = v;
          }
        }
      }
    }
  };
  g.prototype.guessLen13b = function (e, t) {
    var i = Math.max(t, e) | 1;
    var n = i & 1;
    var r = 0;
    for (i = i / 2 | 0; i; i >>>= 1) {
      r++;
    }
    return 1 << r + 1 + n;
  };
  g.prototype.conjugate = function (e, t, i) {
    if (!(i <= 1)) {
      for (var n = 0; n < i / 2; n++) {
        var r = e[n];
        e[n] = e[i - n - 1];
        e[i - n - 1] = r;
        r = t[n];
        t[n] = -t[i - n - 1];
        t[i - n - 1] = -r;
      }
    }
  };
  g.prototype.normalize13b = function (e, t) {
    var i = 0;
    for (var n = 0; n < t / 2; n++) {
      var r = Math.round(e[n * 2 + 1] / t) * 8192 + Math.round(e[n * 2] / t) + i;
      e[n] = r & 67108863;
      i = r < 67108864 ? 0 : r / 67108864 | 0;
    }
    return e;
  };
  g.prototype.convert13b = function (e, t, i, n) {
    var o = 0;
    for (var a = 0; a < t; a++) {
      o += e[a] | 0;
      i[a * 2] = o & 8191;
      o >>>= 13;
      i[a * 2 + 1] = o & 8191;
      o >>>= 13;
    }
    for (a = t * 2; a < n; ++a) {
      i[a] = 0;
    }
    r(o === 0);
    r((o & -8192) == 0);
  };
  g.prototype.stub = function (e) {
    var t = new Array(e);
    for (var i = 0; i < e; i++) {
      t[i] = 0;
    }
    return t;
  };
  g.prototype.mulp = function (e, t, i) {
    var n = this.guessLen13b(e.length, t.length) * 2;
    var r = this.makeRBT(n);
    var o = this.stub(n);
    var a = new Array(n);
    var s = new Array(n);
    var c = new Array(n);
    var u = new Array(n);
    var l = new Array(n);
    var h = new Array(n);
    var f = i.words;
    f.length = n;
    this.convert13b(e.words, e.length, a, n);
    this.convert13b(t.words, t.length, u, n);
    this.transform(a, o, s, c, n, r);
    this.transform(u, o, l, h, n, r);
    for (var d = 0; d < n; d++) {
      var p = s[d] * l[d] - c[d] * h[d];
      c[d] = s[d] * h[d] + c[d] * l[d];
      s[d] = p;
    }
    this.conjugate(s, c, n);
    this.transform(s, c, f, o, n, r);
    this.conjugate(f, o, n);
    this.normalize13b(f, n);
    i.negative = e.negative ^ t.negative;
    i.length = e.length + t.length;
    return i.strip();
  };
  a.prototype.mul = function (e) {
    var t = new a(null);
    t.words = new Array(this.length + e.length);
    return this.mulTo(e, t);
  };
  a.prototype.mulf = function (e) {
    var t = new a(null);
    t.words = new Array(this.length + e.length);
    return m(this, e, t);
  };
  a.prototype.imul = function (e) {
    return this.clone().mulTo(e, this);
  };
  a.prototype.imuln = function (e) {
    r(typeof e == "number");
    r(e < 67108864);
    var t = 0;
    for (var i = 0; i < this.length; i++) {
      var n = (this.words[i] | 0) * e;
      var o = (n & 67108863) + (t & 67108863);
      t >>= 26;
      t += n / 67108864 | 0;
      t += o >>> 26;
      this.words[i] = o & 67108863;
    }
    if (t !== 0) {
      this.words[i] = t;
      this.length++;
    }
    return this;
  };
  a.prototype.muln = function (e) {
    return this.clone().imuln(e);
  };
  a.prototype.sqr = function () {
    return this.mul(this);
  };
  a.prototype.isqr = function () {
    return this.imul(this.clone());
  };
  a.prototype.pow = function (e) {
    var t = function (e) {
      for (var t = new Array(e.bitLength()), i = 0; i < t.length; i++) {
        var n = i / 26 | 0;
        var r = i % 26;
        t[i] = (e.words[n] & 1 << r) >>> r;
      }
      return t;
    }(e);
    if (t.length === 0) {
      return new a(1);
    }
    for (var i = this, n = 0; n < t.length && t[n] === 0; i = i.sqr()) {
      n++;
    }
    if (++n < t.length) {
      for (var r = i.sqr(); n < t.length; n++, r = r.sqr()) {
        if (t[n] !== 0) {
          i = i.mul(r);
        }
      }
    }
    return i;
  };
  a.prototype.iushln = function (e) {
    r(typeof e == "number" && e >= 0);
    var t;
    var i = e % 26;
    var n = (e - i) / 26;
    var o = 67108863 >>> 26 - i << 26 - i;
    if (i !== 0) {
      var a = 0;
      for (t = 0; t < this.length; t++) {
        var s = this.words[t] & o;
        var c = (this.words[t] | 0) - s << i;
        this.words[t] = c | a;
        a = s >>> 26 - i;
      }
      if (a) {
        this.words[t] = a;
        this.length++;
      }
    }
    if (n !== 0) {
      for (t = this.length - 1; t >= 0; t--) {
        this.words[t + n] = this.words[t];
      }
      for (t = 0; t < n; t++) {
        this.words[t] = 0;
      }
      this.length += n;
    }
    return this.strip();
  };
  a.prototype.ishln = function (e) {
    r(this.negative === 0);
    return this.iushln(e);
  };
  a.prototype.iushrn = function (e, t, i) {
    var n;
    r(typeof e == "number" && e >= 0);
    n = t ? (t - t % 26) / 26 : 0;
    var o = e % 26;
    var a = Math.min((e - o) / 26, this.length);
    var s = 67108863 >>> o << o ^ 67108863;
    var c = i;
    n -= a;
    n = Math.max(0, n);
    if (c) {
      for (var u = 0; u < a; u++) {
        c.words[u] = this.words[u];
      }
      c.length = a;
    }
    if (a === 0) ;else if (this.length > a) {
      this.length -= a;
      u = 0;
      for (; u < this.length; u++) {
        this.words[u] = this.words[u + a];
      }
    } else {
      this.words[0] = 0;
      this.length = 1;
    }
    var l = 0;
    for (u = this.length - 1; u >= 0 && (l !== 0 || u >= n); u--) {
      var h = this.words[u] | 0;
      this.words[u] = l << 26 - o | h >>> o;
      l = h & s;
    }
    if (c && l !== 0) {
      c.words[c.length++] = l;
    }
    if (this.length === 0) {
      this.words[0] = 0;
      this.length = 1;
    }
    return this.strip();
  };
  a.prototype.ishrn = function (e, t, i) {
    r(this.negative === 0);
    return this.iushrn(e, t, i);
  };
  a.prototype.shln = function (e) {
    return this.clone().ishln(e);
  };
  a.prototype.ushln = function (e) {
    return this.clone().iushln(e);
  };
  a.prototype.shrn = function (e) {
    return this.clone().ishrn(e);
  };
  a.prototype.ushrn = function (e) {
    return this.clone().iushrn(e);
  };
  a.prototype.testn = function (e) {
    r(typeof e == "number" && e >= 0);
    var t = e % 26;
    var i = (e - t) / 26;
    var n = 1 << t;
    return !(this.length <= i) && !!(this.words[i] & n);
  };
  a.prototype.imaskn = function (e) {
    r(typeof e == "number" && e >= 0);
    var t = e % 26;
    var i = (e - t) / 26;
    r(this.negative === 0, "imaskn works only with positive numbers");
    if (this.length <= i) {
      return this;
    }
    if (t !== 0) {
      i++;
    }
    this.length = Math.min(i, this.length);
    if (t !== 0) {
      var n = 67108863 >>> t << t ^ 67108863;
      this.words[this.length - 1] &= n;
    }
    return this.strip();
  };
  a.prototype.maskn = function (e) {
    return this.clone().imaskn(e);
  };
  a.prototype.iaddn = function (e) {
    r(typeof e == "number");
    r(e < 67108864);
    if (e < 0) {
      return this.isubn(-e);
    } else if (this.negative !== 0) {
      if (this.length === 1 && (this.words[0] | 0) < e) {
        this.words[0] = e - (this.words[0] | 0);
        this.negative = 0;
        return this;
      } else {
        this.negative = 0;
        this.isubn(e);
        this.negative = 1;
        return this;
      }
    } else {
      return this._iaddn(e);
    }
  };
  a.prototype._iaddn = function (e) {
    this.words[0] += e;
    for (var t = 0; t < this.length && this.words[t] >= 67108864; t++) {
      this.words[t] -= 67108864;
      if (t === this.length - 1) {
        this.words[t + 1] = 1;
      } else {
        this.words[t + 1]++;
      }
    }
    this.length = Math.max(this.length, t + 1);
    return this;
  };
  a.prototype.isubn = function (e) {
    r(typeof e == "number");
    r(e < 67108864);
    if (e < 0) {
      return this.iaddn(-e);
    }
    if (this.negative !== 0) {
      this.negative = 0;
      this.iaddn(e);
      this.negative = 1;
      return this;
    }
    this.words[0] -= e;
    if (this.length === 1 && this.words[0] < 0) {
      this.words[0] = -this.words[0];
      this.negative = 1;
    } else {
      for (var t = 0; t < this.length && this.words[t] < 0; t++) {
        this.words[t] += 67108864;
        this.words[t + 1] -= 1;
      }
    }
    return this.strip();
  };
  a.prototype.addn = function (e) {
    return this.clone().iaddn(e);
  };
  a.prototype.subn = function (e) {
    return this.clone().isubn(e);
  };
  a.prototype.iabs = function () {
    this.negative = 0;
    return this;
  };
  a.prototype.abs = function () {
    return this.clone().iabs();
  };
  a.prototype._ishlnsubmul = function (e, t, i) {
    var n;
    var o;
    var a = e.length + i;
    this._expand(a);
    var s = 0;
    for (n = 0; n < e.length; n++) {
      o = (this.words[n + i] | 0) + s;
      var c = (e.words[n] | 0) * t;
      s = ((o -= c & 67108863) >> 26) - (c / 67108864 | 0);
      this.words[n + i] = o & 67108863;
    }
    for (; n < this.length - i; n++) {
      s = (o = (this.words[n + i] | 0) + s) >> 26;
      this.words[n + i] = o & 67108863;
    }
    if (s === 0) {
      return this.strip();
    }
    r(s === -1);
    s = 0;
    n = 0;
    for (; n < this.length; n++) {
      s = (o = -(this.words[n] | 0) + s) >> 26;
      this.words[n] = o & 67108863;
    }
    this.negative = 1;
    return this.strip();
  };
  a.prototype._wordDiv = function (e, t) {
    this.length;
    var i = e.length;
    var n = this.clone();
    var r = e;
    var o = r.words[r.length - 1] | 0;
    if ((i = 26 - this._countBits(o)) !== 0) {
      r = r.ushln(i);
      n.iushln(i);
      o = r.words[r.length - 1] | 0;
    }
    var s;
    var c = n.length - r.length;
    if (t !== "mod") {
      (s = new a(null)).length = c + 1;
      s.words = new Array(s.length);
      for (var u = 0; u < s.length; u++) {
        s.words[u] = 0;
      }
    }
    var l = n.clone()._ishlnsubmul(r, 1, c);
    if (l.negative === 0) {
      n = l;
      if (s) {
        s.words[c] = 1;
      }
    }
    for (var h = c - 1; h >= 0; h--) {
      var f = (n.words[r.length + h] | 0) * 67108864 + (n.words[r.length + h - 1] | 0);
      f = Math.min(f / o | 0, 67108863);
      n._ishlnsubmul(r, f, h);
      while (n.negative !== 0) {
        f--;
        n.negative = 0;
        n._ishlnsubmul(r, 1, h);
        if (!n.isZero()) {
          n.negative ^= 1;
        }
      }
      if (s) {
        s.words[h] = f;
      }
    }
    if (s) {
      s.strip();
    }
    n.strip();
    if (t !== "div" && i !== 0) {
      n.iushrn(i);
    }
    return {
      div: s || null,
      mod: n
    };
  };
  a.prototype.divmod = function (e, t, i) {
    r(!e.isZero());
    if (this.isZero()) {
      return {
        div: new a(0),
        mod: new a(0)
      };
    } else if (this.negative !== 0 && e.negative === 0) {
      s = this.neg().divmod(e, t);
      if (t !== "mod") {
        n = s.div.neg();
      }
      if (t !== "div") {
        o = s.mod.neg();
        if (i && o.negative !== 0) {
          o.iadd(e);
        }
      }
      return {
        div: n,
        mod: o
      };
    } else if (this.negative === 0 && e.negative !== 0) {
      s = this.divmod(e.neg(), t);
      if (t !== "mod") {
        n = s.div.neg();
      }
      return {
        div: n,
        mod: s.mod
      };
    } else if ((this.negative & e.negative) != 0) {
      s = this.neg().divmod(e.neg(), t);
      if (t !== "div") {
        o = s.mod.neg();
        if (i && o.negative !== 0) {
          o.isub(e);
        }
      }
      return {
        div: s.div,
        mod: o
      };
    } else if (e.length > this.length || this.cmp(e) < 0) {
      return {
        div: new a(0),
        mod: this
      };
    } else if (e.length === 1) {
      if (t === "div") {
        return {
          div: this.divn(e.words[0]),
          mod: null
        };
      } else if (t === "mod") {
        return {
          div: null,
          mod: new a(this.modn(e.words[0]))
        };
      } else {
        return {
          div: this.divn(e.words[0]),
          mod: new a(this.modn(e.words[0]))
        };
      }
    } else {
      return this._wordDiv(e, t);
    }
    var n;
    var o;
    var s;
  };
  a.prototype.div = function (e) {
    return this.divmod(e, "div", false).div;
  };
  a.prototype.mod = function (e) {
    return this.divmod(e, "mod", false).mod;
  };
  a.prototype.umod = function (e) {
    return this.divmod(e, "mod", true).mod;
  };
  a.prototype.divRound = function (e) {
    var t = this.divmod(e);
    if (t.mod.isZero()) {
      return t.div;
    }
    var i = t.div.negative !== 0 ? t.mod.isub(e) : t.mod;
    var n = e.ushrn(1);
    var r = e.andln(1);
    var o = i.cmp(n);
    if (o < 0 || r === 1 && o === 0) {
      return t.div;
    } else if (t.div.negative !== 0) {
      return t.div.isubn(1);
    } else {
      return t.div.iaddn(1);
    }
  };
  a.prototype.modn = function (e) {
    r(e <= 67108863);
    var t = 67108864 % e;
    var i = 0;
    for (var n = this.length - 1; n >= 0; n--) {
      i = (t * i + (this.words[n] | 0)) % e;
    }
    return i;
  };
  a.prototype.idivn = function (e) {
    r(e <= 67108863);
    var t = 0;
    for (var i = this.length - 1; i >= 0; i--) {
      var n = (this.words[i] | 0) + t * 67108864;
      this.words[i] = n / e | 0;
      t = n % e;
    }
    return this.strip();
  };
  a.prototype.divn = function (e) {
    return this.clone().idivn(e);
  };
  a.prototype.egcd = function (e) {
    r(e.negative === 0);
    r(!e.isZero());
    var t = this;
    var i = e.clone();
    t = t.negative !== 0 ? t.umod(e) : t.clone();
    var n = new a(1);
    var o = new a(0);
    var s = new a(0);
    var c = new a(1);
    var u = 0;
    while (t.isEven() && i.isEven()) {
      t.iushrn(1);
      i.iushrn(1);
      ++u;
    }
    for (var l = i.clone(), h = t.clone(); !t.isZero();) {
      for (var f = 0, d = 1; (t.words[0] & d) == 0 && f < 26; d <<= 1) {
        ++f;
      }
      if (f > 0) {
        for (t.iushrn(f); f-- > 0;) {
          if (n.isOdd() || o.isOdd()) {
            n.iadd(l);
            o.isub(h);
          }
          n.iushrn(1);
          o.iushrn(1);
        }
      }
      for (var p = 0, m = 1; (i.words[0] & m) == 0 && p < 26; m <<= 1) {
        ++p;
      }
      if (p > 0) {
        for (i.iushrn(p); p-- > 0;) {
          if (s.isOdd() || c.isOdd()) {
            s.iadd(l);
            c.isub(h);
          }
          s.iushrn(1);
          c.iushrn(1);
        }
      }
      if (t.cmp(i) >= 0) {
        t.isub(i);
        n.isub(s);
        o.isub(c);
      } else {
        i.isub(t);
        s.isub(n);
        c.isub(o);
      }
    }
    return {
      a: s,
      b: c,
      gcd: i.iushln(u)
    };
  };
  a.prototype._invmp = function (e) {
    r(e.negative === 0);
    r(!e.isZero());
    var t = this;
    var i = e.clone();
    t = t.negative !== 0 ? t.umod(e) : t.clone();
    var n;
    for (var o = new a(1), s = new a(0), c = i.clone(); t.cmpn(1) > 0 && i.cmpn(1) > 0;) {
      for (var u = 0, l = 1; (t.words[0] & l) == 0 && u < 26; l <<= 1) {
        ++u;
      }
      if (u > 0) {
        for (t.iushrn(u); u-- > 0;) {
          if (o.isOdd()) {
            o.iadd(c);
          }
          o.iushrn(1);
        }
      }
      for (var h = 0, f = 1; (i.words[0] & f) == 0 && h < 26; f <<= 1) {
        ++h;
      }
      if (h > 0) {
        for (i.iushrn(h); h-- > 0;) {
          if (s.isOdd()) {
            s.iadd(c);
          }
          s.iushrn(1);
        }
      }
      if (t.cmp(i) >= 0) {
        t.isub(i);
        o.isub(s);
      } else {
        i.isub(t);
        s.isub(o);
      }
    }
    if ((n = t.cmpn(1) === 0 ? o : s).cmpn(0) < 0) {
      n.iadd(e);
    }
    return n;
  };
  a.prototype.gcd = function (e) {
    if (this.isZero()) {
      return e.abs();
    }
    if (e.isZero()) {
      return this.abs();
    }
    var t = this.clone();
    var i = e.clone();
    t.negative = 0;
    i.negative = 0;
    for (var n = 0; t.isEven() && i.isEven(); n++) {
      t.iushrn(1);
      i.iushrn(1);
    }
    while (true) {
      while (t.isEven()) {
        t.iushrn(1);
      }
      while (i.isEven()) {
        i.iushrn(1);
      }
      var r = t.cmp(i);
      if (r < 0) {
        var o = t;
        t = i;
        i = o;
      } else if (r === 0 || i.cmpn(1) === 0) {
        break;
      }
      t.isub(i);
    }
    return i.iushln(n);
  };
  a.prototype.invm = function (e) {
    return this.egcd(e).a.umod(e);
  };
  a.prototype.isEven = function () {
    return (this.words[0] & 1) == 0;
  };
  a.prototype.isOdd = function () {
    return (this.words[0] & 1) == 1;
  };
  a.prototype.andln = function (e) {
    return this.words[0] & e;
  };
  a.prototype.bincn = function (e) {
    r(typeof e == "number");
    var t = e % 26;
    var i = (e - t) / 26;
    var n = 1 << t;
    if (this.length <= i) {
      this._expand(i + 1);
      this.words[i] |= n;
      return this;
    }
    for (var o = n, a = i; o !== 0 && a < this.length; a++) {
      var s = this.words[a] | 0;
      o = (s += o) >>> 26;
      s &= 67108863;
      this.words[a] = s;
    }
    if (o !== 0) {
      this.words[a] = o;
      this.length++;
    }
    return this;
  };
  a.prototype.isZero = function () {
    return this.length === 1 && this.words[0] === 0;
  };
  a.prototype.cmpn = function (e) {
    var t;
    var i = e < 0;
    if (this.negative !== 0 && !i) {
      return -1;
    }
    if (this.negative === 0 && i) {
      return 1;
    }
    this.strip();
    if (this.length > 1) {
      t = 1;
    } else {
      if (i) {
        e = -e;
      }
      r(e <= 67108863, "Number is too big");
      var n = this.words[0] | 0;
      t = n === e ? 0 : n < e ? -1 : 1;
    }
    if (this.negative !== 0) {
      return -t | 0;
    } else {
      return t;
    }
  };
  a.prototype.cmp = function (e) {
    if (this.negative !== 0 && e.negative === 0) {
      return -1;
    }
    if (this.negative === 0 && e.negative !== 0) {
      return 1;
    }
    var t = this.ucmp(e);
    if (this.negative !== 0) {
      return -t | 0;
    } else {
      return t;
    }
  };
  a.prototype.ucmp = function (e) {
    if (this.length > e.length) {
      return 1;
    }
    if (this.length < e.length) {
      return -1;
    }
    var t = 0;
    for (var i = this.length - 1; i >= 0; i--) {
      var n = this.words[i] | 0;
      var r = e.words[i] | 0;
      if (n !== r) {
        if (n < r) {
          t = -1;
        } else if (n > r) {
          t = 1;
        }
        break;
      }
    }
    return t;
  };
  a.prototype.gtn = function (e) {
    return this.cmpn(e) === 1;
  };
  a.prototype.gt = function (e) {
    return this.cmp(e) === 1;
  };
  a.prototype.gten = function (e) {
    return this.cmpn(e) >= 0;
  };
  a.prototype.gte = function (e) {
    return this.cmp(e) >= 0;
  };
  a.prototype.ltn = function (e) {
    return this.cmpn(e) === -1;
  };
  a.prototype.lt = function (e) {
    return this.cmp(e) === -1;
  };
  a.prototype.lten = function (e) {
    return this.cmpn(e) <= 0;
  };
  a.prototype.lte = function (e) {
    return this.cmp(e) <= 0;
  };
  a.prototype.eqn = function (e) {
    return this.cmpn(e) === 0;
  };
  a.prototype.eq = function (e) {
    return this.cmp(e) === 0;
  };
  a.red = function (e) {
    return new A(e);
  };
  a.prototype.toRed = function (e) {
    r(!this.red, "Already a number in reduction context");
    r(this.negative === 0, "red works only with positives");
    return e.convertTo(this)._forceRed(e);
  };
  a.prototype.fromRed = function () {
    r(this.red, "fromRed works only with numbers in reduction context");
    return this.red.convertFrom(this);
  };
  a.prototype._forceRed = function (e) {
    this.red = e;
    return this;
  };
  a.prototype.forceRed = function (e) {
    r(!this.red, "Already a number in reduction context");
    return this._forceRed(e);
  };
  a.prototype.redAdd = function (e) {
    r(this.red, "redAdd works only with red numbers");
    return this.red.add(this, e);
  };
  a.prototype.redIAdd = function (e) {
    r(this.red, "redIAdd works only with red numbers");
    return this.red.iadd(this, e);
  };
  a.prototype.redSub = function (e) {
    r(this.red, "redSub works only with red numbers");
    return this.red.sub(this, e);
  };
  a.prototype.redISub = function (e) {
    r(this.red, "redISub works only with red numbers");
    return this.red.isub(this, e);
  };
  a.prototype.redShl = function (e) {
    r(this.red, "redShl works only with red numbers");
    return this.red.shl(this, e);
  };
  a.prototype.redMul = function (e) {
    r(this.red, "redMul works only with red numbers");
    this.red._verify2(this, e);
    return this.red.mul(this, e);
  };
  a.prototype.redIMul = function (e) {
    r(this.red, "redMul works only with red numbers");
    this.red._verify2(this, e);
    return this.red.imul(this, e);
  };
  a.prototype.redSqr = function () {
    r(this.red, "redSqr works only with red numbers");
    this.red._verify1(this);
    return this.red.sqr(this);
  };
  a.prototype.redISqr = function () {
    r(this.red, "redISqr works only with red numbers");
    this.red._verify1(this);
    return this.red.isqr(this);
  };
  a.prototype.redSqrt = function () {
    r(this.red, "redSqrt works only with red numbers");
    this.red._verify1(this);
    return this.red.sqrt(this);
  };
  a.prototype.redInvm = function () {
    r(this.red, "redInvm works only with red numbers");
    this.red._verify1(this);
    return this.red.invm(this);
  };
  a.prototype.redNeg = function () {
    r(this.red, "redNeg works only with red numbers");
    this.red._verify1(this);
    return this.red.neg(this);
  };
  a.prototype.redPow = function (e) {
    r(this.red && !e.red, "redPow(normalNum)");
    this.red._verify1(this);
    return this.red.pow(this, e);
  };
  var _ = {
    k256: null,
    p224: null,
    p192: null,
    p25519: null
  };
  function v(e, t) {
    this.name = e;
    this.p = new a(t, 16);
    this.n = this.p.bitLength();
    this.k = new a(1).iushln(this.n).isub(this.p);
    this.tmp = this._tmp();
  }
  function y() {
    v.call(this, "k256", "ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff fffffffe fffffc2f");
  }
  function b() {
    v.call(this, "p224", "ffffffff ffffffff ffffffff ffffffff 00000000 00000000 00000001");
  }
  function E() {
    v.call(this, "p192", "ffffffff ffffffff ffffffff fffffffe ffffffff ffffffff");
  }
  function T() {
    v.call(this, "25519", "7fffffffffffffff ffffffffffffffff ffffffffffffffff ffffffffffffffed");
  }
  function A(e) {
    if (typeof e == "string") {
      var t = a._prime(e);
      this.m = t.p;
      this.prime = t;
    } else {
      r(e.gtn(1), "modulus must be greater than 1");
      this.m = e;
      this.prime = null;
    }
  }
  function x(e) {
    A.call(this, e);
    this.shift = this.m.bitLength();
    if (this.shift % 26 != 0) {
      this.shift += 26 - this.shift % 26;
    }
    this.r = new a(1).iushln(this.shift);
    this.r2 = this.imod(this.r.sqr());
    this.rinv = this.r._invmp(this.m);
    this.minv = this.rinv.mul(this.r).isubn(1).div(this.m);
    this.minv = this.minv.umod(this.r);
    this.minv = this.r.sub(this.minv);
  }
  v.prototype._tmp = function () {
    var e = new a(null);
    e.words = new Array(Math.ceil(this.n / 13));
    return e;
  };
  v.prototype.ireduce = function (e) {
    var t;
    var i = e;
    do {
      this.split(i, this.tmp);
      t = (i = (i = this.imulK(i)).iadd(this.tmp)).bitLength();
    } while (t > this.n);
    var n = t < this.n ? -1 : i.ucmp(this.p);
    if (n === 0) {
      i.words[0] = 0;
      i.length = 1;
    } else if (n > 0) {
      i.isub(this.p);
    } else {
      i.strip();
    }
    return i;
  };
  v.prototype.split = function (e, t) {
    e.iushrn(this.n, 0, t);
  };
  v.prototype.imulK = function (e) {
    return e.imul(this.k);
  };
  o(y, v);
  y.prototype.split = function (e, t) {
    for (var i = Math.min(e.length, 9), n = 0; n < i; n++) {
      t.words[n] = e.words[n];
    }
    t.length = i;
    if (e.length <= 9) {
      e.words[0] = 0;
      e.length = 1;
      return;
    }
    var r = e.words[9];
    t.words[t.length++] = r & 4194303;
    n = 10;
    for (; n < e.length; n++) {
      var o = e.words[n] | 0;
      e.words[n - 10] = (o & 4194303) << 4 | r >>> 22;
      r = o;
    }
    r >>>= 22;
    e.words[n - 10] = r;
    if (r === 0 && e.length > 10) {
      e.length -= 10;
    } else {
      e.length -= 9;
    }
  };
  y.prototype.imulK = function (e) {
    e.words[e.length] = 0;
    e.words[e.length + 1] = 0;
    e.length += 2;
    var t = 0;
    for (var i = 0; i < e.length; i++) {
      var n = e.words[i] | 0;
      t += n * 977;
      e.words[i] = t & 67108863;
      t = n * 64 + (t / 67108864 | 0);
    }
    if (e.words[e.length - 1] === 0) {
      e.length--;
      if (e.words[e.length - 1] === 0) {
        e.length--;
      }
    }
    return e;
  };
  o(b, v);
  o(E, v);
  o(T, v);
  T.prototype.imulK = function (e) {
    var t = 0;
    for (var i = 0; i < e.length; i++) {
      var n = (e.words[i] | 0) * 19 + t;
      var r = n & 67108863;
      n >>>= 26;
      e.words[i] = r;
      t = n;
    }
    if (t !== 0) {
      e.words[e.length++] = t;
    }
    return e;
  };
  a._prime = function (e) {
    if (_[e]) {
      return _[e];
    }
    var t;
    if (e === "k256") {
      t = new y();
    } else if (e === "p224") {
      t = new b();
    } else if (e === "p192") {
      t = new E();
    } else {
      if (e !== "p25519") {
        throw new Error("Unknown prime " + e);
      }
      t = new T();
    }
    _[e] = t;
    return t;
  };
  A.prototype._verify1 = function (e) {
    r(e.negative === 0, "red works only with positives");
    r(e.red, "red works only with red numbers");
  };
  A.prototype._verify2 = function (e, t) {
    r((e.negative | t.negative) == 0, "red works only with positives");
    r(e.red && e.red === t.red, "red works only with red numbers");
  };
  A.prototype.imod = function (e) {
    if (this.prime) {
      return this.prime.ireduce(e)._forceRed(this);
    } else {
      return e.umod(this.m)._forceRed(this);
    }
  };
  A.prototype.neg = function (e) {
    if (e.isZero()) {
      return e.clone();
    } else {
      return this.m.sub(e)._forceRed(this);
    }
  };
  A.prototype.add = function (e, t) {
    this._verify2(e, t);
    var i = e.add(t);
    if (i.cmp(this.m) >= 0) {
      i.isub(this.m);
    }
    return i._forceRed(this);
  };
  A.prototype.iadd = function (e, t) {
    this._verify2(e, t);
    var i = e.iadd(t);
    if (i.cmp(this.m) >= 0) {
      i.isub(this.m);
    }
    return i;
  };
  A.prototype.sub = function (e, t) {
    this._verify2(e, t);
    var i = e.sub(t);
    if (i.cmpn(0) < 0) {
      i.iadd(this.m);
    }
    return i._forceRed(this);
  };
  A.prototype.isub = function (e, t) {
    this._verify2(e, t);
    var i = e.isub(t);
    if (i.cmpn(0) < 0) {
      i.iadd(this.m);
    }
    return i;
  };
  A.prototype.shl = function (e, t) {
    this._verify1(e);
    return this.imod(e.ushln(t));
  };
  A.prototype.imul = function (e, t) {
    this._verify2(e, t);
    return this.imod(e.imul(t));
  };
  A.prototype.mul = function (e, t) {
    this._verify2(e, t);
    return this.imod(e.mul(t));
  };
  A.prototype.isqr = function (e) {
    return this.imul(e, e.clone());
  };
  A.prototype.sqr = function (e) {
    return this.mul(e, e);
  };
  A.prototype.sqrt = function (e) {
    if (e.isZero()) {
      return e.clone();
    }
    var t = this.m.andln(3);
    r(t % 2 == 1);
    if (t === 3) {
      var i = this.m.add(new a(1)).iushrn(2);
      return this.pow(e, i);
    }
    for (var n = this.m.subn(1), o = 0; !n.isZero() && n.andln(1) === 0;) {
      o++;
      n.iushrn(1);
    }
    r(!n.isZero());
    var s = new a(1).toRed(this);
    var c = s.redNeg();
    var u = this.m.subn(1).iushrn(1);
    var l = this.m.bitLength();
    for (l = new a(l * 2 * l).toRed(this); this.pow(l, u).cmp(c) !== 0;) {
      l.redIAdd(c);
    }
    var h = this.pow(l, n);
    var f = this.pow(e, n.addn(1).iushrn(1));
    for (var d = this.pow(e, n), p = o; d.cmp(s) !== 0;) {
      for (var m = d, g = 0; m.cmp(s) !== 0; g++) {
        m = m.redSqr();
      }
      r(g < p);
      var _ = this.pow(h, new a(1).iushln(p - g - 1));
      f = f.redMul(_);
      h = _.redSqr();
      d = d.redMul(h);
      p = g;
    }
    return f;
  };
  A.prototype.invm = function (e) {
    var t = e._invmp(this.m);
    if (t.negative !== 0) {
      t.negative = 0;
      return this.imod(t).redNeg();
    } else {
      return this.imod(t);
    }
  };
  A.prototype.pow = function (e, t) {
    if (t.isZero()) {
      return new a(1).toRed(this);
    }
    if (t.cmpn(1) === 0) {
      return e.clone();
    }
    var i = new Array(16);
    i[0] = new a(1).toRed(this);
    i[1] = e;
    for (var n = 2; n < i.length; n++) {
      i[n] = this.mul(i[n - 1], e);
    }
    var r = i[0];
    var o = 0;
    var s = 0;
    var c = t.bitLength() % 26;
    if (c === 0) {
      c = 26;
    }
    n = t.length - 1;
    for (; n >= 0; n--) {
      var u = t.words[n];
      for (var l = c - 1; l >= 0; l--) {
        var h = u >> l & 1;
        if (r !== i[0]) {
          r = this.sqr(r);
        }
        if (h !== 0 || o !== 0) {
          o <<= 1;
          o |= h;
          if (++s === 4 || n === 0 && l === 0) {
            r = this.mul(r, i[o]);
            s = 0;
            o = 0;
          }
        } else {
          s = 0;
        }
      }
      c = 26;
    }
    return r;
  };
  A.prototype.convertTo = function (e) {
    var t = e.umod(this.m);
    if (t === e) {
      return t.clone();
    } else {
      return t;
    }
  };
  A.prototype.convertFrom = function (e) {
    var t = e.clone();
    t.red = null;
    return t;
  };
  a.mont = function (e) {
    return new x(e);
  };
  o(x, A);
  x.prototype.convertTo = function (e) {
    return this.imod(e.ushln(this.shift));
  };
  x.prototype.convertFrom = function (e) {
    var t = this.imod(e.mul(this.rinv));
    t.red = null;
    return t;
  };
  x.prototype.imul = function (e, t) {
    if (e.isZero() || t.isZero()) {
      e.words[0] = 0;
      e.length = 1;
      return e;
    }
    var i = e.imul(t);
    var n = i.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m);
    var r = i.isub(n).iushrn(this.shift);
    var o = r;
    if (r.cmp(this.m) >= 0) {
      o = r.isub(this.m);
    } else if (r.cmpn(0) < 0) {
      o = r.iadd(this.m);
    }
    return o._forceRed(this);
  };
  x.prototype.mul = function (e, t) {
    if (e.isZero() || t.isZero()) {
      return new a(0)._forceRed(this);
    }
    var i = e.mul(t);
    var n = i.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m);
    var r = i.isub(n).iushrn(this.shift);
    var o = r;
    if (r.cmp(this.m) >= 0) {
      o = r.isub(this.m);
    } else if (r.cmpn(0) < 0) {
      o = r.iadd(this.m);
    }
    return o._forceRed(this);
  };
  x.prototype.invm = function (e) {
    return this.imod(e._invmp(this.m).mul(this.r2))._forceRed(this);
  };
})(e, this);