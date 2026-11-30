module.exports = function (e, t) {
  var i = e[0];
  var r = e[1];
  var o = e[2];
  var a = t[0];
  var s = t[1];
  var c = t[2];
  return Math.abs(i - a) <= n * Math.max(1, Math.abs(i), Math.abs(a)) && Math.abs(r - s) <= n * Math.max(1, Math.abs(r), Math.abs(s)) && Math.abs(o - c) <= n * Math.max(1, Math.abs(o), Math.abs(c));
};
var n = require("./gl-matrix-vec3-epsilon.js");