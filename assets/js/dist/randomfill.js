var e = require("./core-js-global.js");
var n = require("./process-browser.js");
function r() {
  throw new Error("secure random number generation not supported by this browser\nuse chrome, FireFox or Internet Explorer 11");
}
var o = require("./safe-buffer.js");
var a = require("./randombytes-browser.js");
var s = o.Buffer;
var c = o.kMaxLength;
var u = e.crypto || e.msCrypto;
var l = Math.pow(2, 32) - 1;
function h(e, t) {
  if (typeof e != "number" || e != e) {
    throw new TypeError("offset must be a number");
  }
  if (e > l || e < 0) {
    throw new TypeError("offset must be a uint32");
  }
  if (e > c || e > t) {
    throw new RangeError("offset out of range");
  }
}
function f(e, t, i) {
  if (typeof e != "number" || e != e) {
    throw new TypeError("size must be a number");
  }
  if (e > l || e < 0) {
    throw new TypeError("size must be a uint32");
  }
  if (e + t > i || e > c) {
    throw new RangeError("buffer too small");
  }
}
function d(e, t, i, r) {
  if (n.browser) {
    var o = e.buffer;
    var s = new Uint8Array(o, t, i);
    u.getRandomValues(s);
    if (r) {
      n.nextTick(function () {
        r(null, e);
      });
      return;
    } else {
      return e;
    }
  }
  if (!r) {
    a(i).copy(e, t);
    return e;
  }
  a(i, function (i, n) {
    if (i) {
      return r(i);
    }
    n.copy(e, t);
    r(null, e);
  });
}
if (u && u.getRandomValues || !n.browser) {
  exports.randomFill = function (t, i, n, r) {
    if (!s.isBuffer(t) && !(t instanceof e.Uint8Array)) {
      throw new TypeError("\"buf\" argument must be a Buffer or Uint8Array");
    }
    if (typeof i == "function") {
      r = i;
      i = 0;
      n = t.length;
    } else if (typeof n == "function") {
      r = n;
      n = t.length - i;
    } else if (typeof r != "function") {
      throw new TypeError("\"cb\" argument must be a function");
    }
    h(i, t.length);
    f(n, i, t.length);
    return d(t, i, n, r);
  };
  exports.randomFillSync = function (t, i = 0, n) {
    if (!s.isBuffer(t) && !(t instanceof e.Uint8Array)) {
      throw new TypeError("\"buf\" argument must be a Buffer or Uint8Array");
    }
    h(i, t.length);
    if (n === undefined) {
      n = t.length - i;
    }
    f(n, i, t.length);
    return d(t, i, n);
  };
} else {
  exports.randomFill = r;
  exports.randomFillSync = r;
}