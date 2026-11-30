module.exports = function (e, t) {
  var i = n(e[0], e[1], e[2]);
  var a = n(t[0], t[1], t[2]);
  r(i, i);
  r(a, a);
  var s = o(i, a);
  if (s > 1) {
    return 0;
  } else {
    return Math.acos(s);
  }
};
var n = require("./gl-matrix-vec3-from-values.js");
var r = require("./gl-matrix-vec3-normalize.js");
var o = require("./gl-matrix-vec3-dot.js");