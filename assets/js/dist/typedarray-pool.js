var e = require("./core-js-global.js");
var n = require("./buffer-browser.js").Buffer;
var r = require("./bit-twiddle.js");
var o = require("./dup.js");
e.__TYPEDARRAY_POOL ||= {
  UINT8: o([32, 0]),
  UINT16: o([32, 0]),
  UINT32: o([32, 0]),
  INT8: o([32, 0]),
  INT16: o([32, 0]),
  INT32: o([32, 0]),
  FLOAT: o([32, 0]),
  DOUBLE: o([32, 0]),
  DATA: o([32, 0]),
  UINT8C: o([32, 0]),
  BUFFER: o([32, 0])
};
var a = typeof Uint8ClampedArray != "undefined";
var s = e.__TYPEDARRAY_POOL;
s.UINT8C ||= o([32, 0]);
s.BUFFER ||= o([32, 0]);
var c = s.DATA;
var u = s.BUFFER;
function l(e) {
  if (e) {
    var t = e.length || e.byteLength;
    var i = r.log2(t);
    c[i].push(e);
  }
}
function h(e) {
  e = r.nextPow2(e);
  var t = r.log2(e);
  var i = c[t];
  if (i.length > 0) {
    return i.pop();
  } else {
    return new ArrayBuffer(e);
  }
}
function f(e) {
  return new Uint8Array(h(e), 0, e);
}
function d(e) {
  return new Uint16Array(h(e * 2), 0, e);
}
function p(e) {
  return new Uint32Array(h(e * 4), 0, e);
}
function m(e) {
  return new Int8Array(h(e), 0, e);
}
function g(e) {
  return new Int16Array(h(e * 2), 0, e);
}
function _(e) {
  return new Int32Array(h(e * 4), 0, e);
}
function v(e) {
  return new Float32Array(h(e * 4), 0, e);
}
function y(e) {
  return new Float64Array(h(e * 8), 0, e);
}
function b(e) {
  if (a) {
    return new Uint8ClampedArray(h(e), 0, e);
  } else {
    return f(e);
  }
}
function E(e) {
  return new DataView(h(e), 0, e);
}
function T(e) {
  e = r.nextPow2(e);
  var t = r.log2(e);
  var i = u[t];
  if (i.length > 0) {
    return i.pop();
  } else {
    return new n(e);
  }
}
exports.free = function (e) {
  if (n.isBuffer(e)) {
    u[r.log2(e.length)].push(e);
  } else {
    if (Object.prototype.toString.call(e) !== "[object ArrayBuffer]") {
      e = e.buffer;
    }
    if (!e) {
      return;
    }
    var t = e.length || e.byteLength;
    var i = r.log2(t) | 0;
    c[i].push(e);
  }
};
exports.freeUint8 = exports.freeUint16 = exports.freeUint32 = exports.freeInt8 = exports.freeInt16 = exports.freeInt32 = exports.freeFloat32 = exports.freeFloat = exports.freeFloat64 = exports.freeDouble = exports.freeUint8Clamped = exports.freeDataView = function (e) {
  l(e.buffer);
};
exports.freeArrayBuffer = l;
exports.freeBuffer = function (e) {
  u[r.log2(e.length)].push(e);
};
exports.malloc = function (e, t) {
  if (t === undefined || t === "arraybuffer") {
    return h(e);
  }
  switch (t) {
    case "uint8":
      return f(e);
    case "uint16":
      return d(e);
    case "uint32":
      return p(e);
    case "int8":
      return m(e);
    case "int16":
      return g(e);
    case "int32":
      return _(e);
    case "float":
    case "float32":
      return v(e);
    case "double":
    case "float64":
      return y(e);
    case "uint8_clamped":
      return b(e);
    case "buffer":
      return T(e);
    case "data":
    case "dataview":
      return E(e);
    default:
      return null;
  }
  return null;
};
exports.mallocArrayBuffer = h;
exports.mallocUint8 = f;
exports.mallocUint16 = d;
exports.mallocUint32 = p;
exports.mallocInt8 = m;
exports.mallocInt16 = g;
exports.mallocInt32 = _;
exports.mallocFloat32 = exports.mallocFloat = v;
exports.mallocFloat64 = exports.mallocDouble = y;
exports.mallocUint8Clamped = b;
exports.mallocDataView = E;
exports.mallocBuffer = T;
exports.clearCache = function () {
  for (var e = 0; e < 32; ++e) {
    s.UINT8[e].length = 0;
    s.UINT16[e].length = 0;
    s.UINT32[e].length = 0;
    s.INT8[e].length = 0;
    s.INT16[e].length = 0;
    s.INT32[e].length = 0;
    s.FLOAT[e].length = 0;
    s.DOUBLE[e].length = 0;
    s.UINT8C[e].length = 0;
    c[e].length = 0;
    u[e].length = 0;
  }
};