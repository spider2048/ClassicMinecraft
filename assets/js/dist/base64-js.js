exports.byteLength = function (e) {
  var t = u(e);
  var i = t[0];
  var n = t[1];
  return (i + n) * 3 / 4 - n;
};
exports.toByteArray = function (e) {
  var t;
  var i = u(e);
  var n = i[0];
  var a = i[1];
  var s = new o(function (e, t, i) {
    return (t + i) * 3 / 4 - i;
  }(0, n, a));
  var c = 0;
  for (var l = a > 0 ? n - 4 : n, h = 0; h < l; h += 4) {
    t = r[e.charCodeAt(h)] << 18 | r[e.charCodeAt(h + 1)] << 12 | r[e.charCodeAt(h + 2)] << 6 | r[e.charCodeAt(h + 3)];
    s[c++] = t >> 16 & 255;
    s[c++] = t >> 8 & 255;
    s[c++] = t & 255;
  }
  if (a === 2) {
    t = r[e.charCodeAt(h)] << 2 | r[e.charCodeAt(h + 1)] >> 4;
    s[c++] = t & 255;
  }
  if (a === 1) {
    t = r[e.charCodeAt(h)] << 10 | r[e.charCodeAt(h + 1)] << 4 | r[e.charCodeAt(h + 2)] >> 2;
    s[c++] = t >> 8 & 255;
    s[c++] = t & 255;
  }
  return s;
};
exports.fromByteArray = function (e) {
  var t;
  var i = e.length;
  var r = i % 3;
  var o = [];
  for (var a = 0, s = i - r; a < s; a += 16383) {
    o.push(l(e, a, a + 16383 > s ? s : a + 16383));
  }
  if (r === 1) {
    t = e[i - 1];
    o.push(n[t >> 2] + n[t << 4 & 63] + "==");
  } else if (r === 2) {
    t = (e[i - 2] << 8) + e[i - 1];
    o.push(n[t >> 10] + n[t >> 4 & 63] + n[t << 2 & 63] + "=");
  }
  return o.join("");
};
var n = [];
var r = [];
var o = typeof Uint8Array != "undefined" ? Uint8Array : Array;
var a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var s = 0, c = a.length; s < c; ++s) {
  n[s] = a[s];
  r[a.charCodeAt(s)] = s;
}
function u(e) {
  var t = e.length;
  if (t % 4 > 0) {
    throw new Error("Invalid string. Length must be a multiple of 4");
  }
  var i = e.indexOf("=");
  if (i === -1) {
    i = t;
  }
  return [i, i === t ? 0 : 4 - i % 4];
}
function l(e, t, i) {
  var r;
  var o;
  var a = [];
  for (var s = t; s < i; s += 3) {
    r = (e[s] << 16 & 16711680) + (e[s + 1] << 8 & 65280) + (e[s + 2] & 255);
    a.push(n[(o = r) >> 18 & 63] + n[o >> 12 & 63] + n[o >> 6 & 63] + n[o & 63]);
  }
  return a.join("");
}
r["-".charCodeAt(0)] = 62;
r["_".charCodeAt(0)] = 63;